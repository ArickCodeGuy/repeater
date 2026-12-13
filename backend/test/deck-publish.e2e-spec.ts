import { describe, expect, it } from 'vitest';
import { createDeck, signUp, type Headers } from './helpers/api';
import { useTestApp } from './helpers/setup';

describe.each([
  ['publish', true],
  ['unpublish', false],
])('POST /deck/%s', (action, isPublic) => {
  const t = useTestApp();
  const send = (auth: Headers, body: object) =>
    t().api.post(`/deck/${action}`).set(auth).send(body);

  it(`sets is_public to ${isPublic} and returns the deck without cards`, async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice, { isPublic: !isPublic });
    const { body } = await send(alice.auth, { id: deck.id }).expect(200);
    expect(body).toEqual({
      id: deck.id,
      name: deck.name,
      description: deck.description,
      is_public: isPublic,
      user_id: alice.id,
    });
  });

  it('is fine to repeat', async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice, { isPublic });
    const { body } = await send(alice.auth, { id: deck.id }).expect(200);
    expect(body.is_public).toBe(isPublic);
  });

  it(`${isPublic ? 'lets' : 'stops'} other users read the deck`, async () => {
    const alice = await signUp(t().api, 'alice');
    const bob = await signUp(t().api, 'bob');
    const deck = await createDeck(t().api, alice, { isPublic: !isPublic });
    await send(alice.auth, { id: deck.id }).expect(200);
    await t()
      .api.get(`/deck/full/${deck.id}`)
      .set(bob.auth)
      .expect(isPublic ? 200 : 404);
  });

  it("refuses another user's deck with 403 and leaves it as it was", async () => {
    const alice = await signUp(t().api, 'alice');
    const bob = await signUp(t().api, 'bob');
    const deck = await createDeck(t().api, alice, { isPublic: true });
    await send(bob.auth, { id: deck.id }).expect(403);
    const [row] = await t().db.query('SELECT is_public FROM "Deck" WHERE id = $1', [deck.id]);
    expect(row.is_public).toBe(true);
  });

  it('returns 404 for a missing deck', async () => {
    const alice = await signUp(t().api);
    await send(alice.auth, { id: 999 }).expect(404);
  });

  it.each([
    ['no id', {}],
    ['id 0', { id: 0 }],
    ['a string id', { id: 'abc' }],
    ['a fractional id', { id: 1.5 }],
  ])('rejects a body with %s with 400', async (_, body) => {
    const alice = await signUp(t().api);
    await send(alice.auth, body).expect(400);
  });

  it('rejects a request without a token with 401', () =>
    t().api.post(`/deck/${action}`).send({ id: 1 }).expect(401));
});
