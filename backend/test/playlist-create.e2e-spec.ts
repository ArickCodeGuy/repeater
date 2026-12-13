import { MAX_DECK_ITEMS, MAX_USER_PLAYLISTS } from '@repeater/shared';
import { describe, expect, it } from 'vitest';
import { createDeck, createPlaylist, signUp, type Headers } from './helpers/api';
import { useTestApp } from './helpers/setup';

describe('POST /playlist/create', () => {
  const t = useTestApp();
  const create = (auth: Headers, body: object) =>
    t().api.post('/playlist/create').set(auth).send(body);
  const playlistCount = async () =>
    (await t().db.query('SELECT count(*)::int AS n FROM "Playlist"'))[0].n as number;

  it('creates a playlist of the user with empty stats', async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice);
    const [a, b, c] = deck.items.map((item) => item.id);
    const { body } = await create(alice.auth, {
      name: 'Hard ones',
      description: 'Text',
      deck_id: deck.id,
      items: [c, a],
      deleted_items: [b],
    }).expect(201);
    expect(body).toEqual({
      id: 1,
      name: 'Hard ones',
      description: 'Text',
      deck_id: deck.id,
      items: [c, a],
      deleted_items: [b],
      stats: { item_stats: [], total_time: 0, play_count: 0 },
    });
  });

  it("works with another user's public deck and with empty lists", async () => {
    const alice = await signUp(t().api, 'alice');
    const bob = await signUp(t().api, 'bob');
    const deck = await createDeck(t().api, alice, { isPublic: true });
    await create(bob.auth, {
      name: 'P',
      description: '',
      deck_id: deck.id,
      items: [],
      deleted_items: [],
    }).expect(201);
  });

  it("hides another user's private deck as 404, like a missing one", async () => {
    const alice = await signUp(t().api, 'alice');
    const bob = await signUp(t().api, 'bob');
    const deck = await createDeck(t().api, alice);
    const body = { name: 'P', description: '', items: [], deleted_items: [] };
    await create(bob.auth, { ...body, deck_id: deck.id }).expect(404);
    await create(bob.auth, { ...body, deck_id: 999 }).expect(404);
    expect(await playlistCount()).toBe(0);
  });

  it.each([
    [
      'a card repeated in items',
      (ids: number[]) => ({ items: [ids[0], ids[0]], deleted_items: [] }),
    ],
    [
      'a card repeated in deleted_items',
      (ids: number[]) => ({ items: [], deleted_items: [ids[0], ids[0]] }),
    ],
    ['a card in both lists', (ids: number[]) => ({ items: [ids[0]], deleted_items: [ids[0]] })],
    [
      'a card of another deck',
      (_: number[], other: number[]) => ({ items: [other[0]], deleted_items: [] }),
    ],
    ['a missing card', () => ({ items: [999], deleted_items: [] })],
  ])('rejects %s with 400 and creates nothing', async (_, lists) => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice);
    const other = await createDeck(t().api, alice, { name: 'Other' });
    const ids = (d: typeof deck) => d.items.map((item) => item.id);
    await create(alice.auth, {
      name: 'P',
      description: '',
      deck_id: deck.id,
      ...lists(ids(deck), ids(other)),
    }).expect(400);
    expect(await playlistCount()).toBe(0);
  });

  it.each([
    ['an empty name', { name: '' }],
    ['a name of 201 characters', { name: 'n'.repeat(201) }],
    ['a description of 2001 characters', { description: 'd'.repeat(2001) }],
    ['deck_id 0', { deck_id: 0 }],
    ['no deleted_items', { deleted_items: undefined }],
    ['items that are not an array', { items: 1 }],
    ['an item that is not an integer', { items: ['1'] }],
    [
      `more than ${MAX_DECK_ITEMS} items`,
      { items: Array.from({ length: MAX_DECK_ITEMS + 1 }, (_, i) => i + 1) },
    ],
  ])('rejects %s with 400', async (_, change) => {
    const alice = await signUp(t().api);
    await createDeck(t().api, alice);
    await create(alice.auth, {
      name: 'P',
      description: '',
      deck_id: 1,
      items: [],
      deleted_items: [],
      ...change,
    }).expect(400);
  });

  it(`refuses a playlist over ${MAX_USER_PLAYLISTS} with 409`, async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice);
    for (let i = 0; i < MAX_USER_PLAYLISTS; i++) {
      await createPlaylist(t().api, alice, deck, { name: `P${i}`, items: [] });
    }
    await create(alice.auth, {
      name: 'One too many',
      description: '',
      deck_id: deck.id,
      items: [],
      deleted_items: [],
    }).expect(409);
    expect(await playlistCount()).toBe(MAX_USER_PLAYLISTS);
  });

  it('lets only one of several simultaneous requests take the last free slot', async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice);
    for (let i = 0; i < MAX_USER_PLAYLISTS - 1; i++) {
      await createPlaylist(t().api, alice, deck, { name: `P${i}`, items: [] });
    }
    const body = { description: '', deck_id: deck.id, items: [], deleted_items: [] };
    const results = await Promise.all(
      [1, 2, 3].map((i) => create(alice.auth, { ...body, name: `Race ${i}` })),
    );
    expect(results.map((res) => res.status).sort()).toEqual([201, 409, 409]);
    expect(await playlistCount()).toBe(MAX_USER_PLAYLISTS);
  });

  it("does not count other users' playlists against the limit", async () => {
    const alice = await signUp(t().api, 'alice');
    const bob = await signUp(t().api, 'bob');
    const deck = await createDeck(t().api, alice, { isPublic: true });
    for (let i = 0; i < MAX_USER_PLAYLISTS; i++) {
      await createPlaylist(t().api, alice, deck, { name: `P${i}`, items: [] });
    }
    await createPlaylist(t().api, bob, deck);
  });

  it('rejects a request without a token with 401', () =>
    t().api.post('/playlist/create').send({}).expect(401));
});
