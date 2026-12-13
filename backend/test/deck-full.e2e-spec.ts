import { describe, expect, it } from 'vitest';
import { card, createDeck, signUp, type Headers } from './helpers/api';
import { useTestApp } from './helpers/setup';

describe('GET /deck/full/:id', () => {
  const t = useTestApp();
  const get = (id: number | string, auth: Headers = {}) =>
    t().api.get(`/deck/full/${id}`).set(auth);

  it('returns the owner their private deck with cards ordered by id', async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice, { items: [card('B'), card('A')] });
    const { body } = await get(deck.id, alice.auth).expect(200);
    expect(body).toEqual(deck);
    expect(body.items.map((item: { id: number }) => item.id)).toEqual([1, 2]);
  });

  it('returns a public deck to other users and without a token', async () => {
    const alice = await signUp(t().api, 'alice');
    const bob = await signUp(t().api, 'bob');
    const deck = await createDeck(t().api, alice, { isPublic: true });
    expect((await get(deck.id, bob.auth).expect(200)).body).toEqual(deck);
    expect((await get(deck.id).expect(200)).body).toEqual(deck);
  });

  it('hides a private deck from others as 404, like a missing one', async () => {
    const alice = await signUp(t().api, 'alice');
    const bob = await signUp(t().api, 'bob');
    const deck = await createDeck(t().api, alice);
    const hidden = await get(deck.id, bob.auth).expect(404);
    const missing = await get(999, bob.auth).expect(404);
    expect(hidden.body.message).toBe(`Deck ${deck.id} not found`);
    expect(missing.body.message).toBe('Deck 999 not found');
    await get(deck.id).expect(404);
  });

  it('treats an invalid token as no token instead of 401', async () => {
    const alice = await signUp(t().api);
    const open = await createDeck(t().api, alice, { isPublic: true });
    const closed = await createDeck(t().api, alice, { name: 'Private' });
    const bad = { Authorization: 'Bearer not-a-jwt' };
    await get(open.id, bad).expect(200);
    await get(closed.id, bad).expect(404);
  });

  it.each(['abc', '1.5'])('rejects id "%s" with 400', async (id) => {
    await get(id).expect(400);
  });
});
