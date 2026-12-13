import { describe, expect, it } from 'vitest';
import { createDeck, signUp, type Headers } from './helpers/api';
import { useTestApp } from './helpers/setup';

describe('GET /deck/list', () => {
  const t = useTestApp();
  const list = (query: string, auth: Headers = {}) => t().api.get(`/deck/list${query}`).set(auth);
  const ids = (body: { id: number }[]) => body.map((deck) => deck.id);

  it('returns decks without cards, in the order of ids', async () => {
    const alice = await signUp(t().api);
    const a = await createDeck(t().api, alice, { name: 'A', isPublic: true });
    const b = await createDeck(t().api, alice, { name: 'B', isPublic: true });
    const { body } = await list(`?ids=${b.id},${a.id}`).expect(200);
    expect(body).toEqual([
      { id: b.id, name: 'B', description: '', is_public: true, user_id: alice.id },
      { id: a.id, name: 'A', description: '', is_public: true, user_id: alice.id },
    ]);
  });

  it("skips missing ids and others' private decks, returns repeated ids once", async () => {
    const alice = await signUp(t().api, 'alice');
    const bob = await signUp(t().api, 'bob');
    const open = await createDeck(t().api, alice, { isPublic: true });
    const closed = await createDeck(t().api, alice, { name: 'Private' });
    const { body } = await list(`?ids=${open.id},999,${closed.id},${open.id}`, bob.auth);
    expect(ids(body)).toEqual([open.id]);
    expect(ids((await list(`?ids=${closed.id}`).expect(200)).body)).toEqual([]);
  });

  it('includes the private decks of the signed in user', async () => {
    const alice = await signUp(t().api);
    const closed = await createDeck(t().api, alice);
    const { body } = await list(`?ids=${closed.id}`, alice.auth).expect(200);
    expect(ids(body)).toEqual([closed.id]);
  });

  it('accepts repeated params, spaces and empty parts', async () => {
    const alice = await signUp(t().api);
    const a = await createDeck(t().api, alice, { isPublic: true });
    const b = await createDeck(t().api, alice, { isPublic: true });
    const { body } = await list(`?ids=${a.id},,%20${b.id}&ids=${a.id}`).expect(200);
    expect(ids(body)).toEqual([a.id, b.id]);
  });

  it('returns [] for an empty ids', () => list('?ids=').expect(200).expect([]));

  it('accepts 500 ids', () =>
    list(`?ids=${Array.from({ length: 500 }, (_, i) => i + 1).join(',')}`).expect(200));

  it.each([
    ['missing ids', ''],
    ['a word', '?ids=abc'],
    ['a fractional id', '?ids=1.5'],
    ['id 0', '?ids=0'],
    ['a negative id', '?ids=-1'],
    ['501 ids', `?ids=${Array.from({ length: 501 }, (_, i) => i + 1).join(',')}`],
  ])('rejects %s with 400', async (_, query) => {
    await list(query).expect(400);
  });
});
