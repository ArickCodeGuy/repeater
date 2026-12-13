import type { DeckFullDto, PlaylistFullDto } from '@repeater/shared';
import { describe, expect, it } from 'vitest';
import { createDeck, createPlaylist, signUp, type TestUser } from './helpers/api';
import { useTestApp } from './helpers/setup';

const STATS = {
  item_stats: [{ id: 1, total_count: 3, success_count: 2, last_play_is_success: true }],
  total_time: 60_000,
  play_count: 1,
};

describe('POST /playlist/update', () => {
  const t = useTestApp();
  const update = (user: TestUser, playlist: PlaylistFullDto, change: object = {}) =>
    t()
      .api.post('/playlist/update')
      .set(user.auth)
      .send({
        id: playlist.id,
        name: playlist.name,
        description: playlist.description,
        items: playlist.items,
        deleted_items: playlist.deleted_items,
        stats: playlist.stats,
        ...change,
      });
  const setup = async () => {
    const alice = await signUp(t().api, 'alice');
    const deck = await createDeck(t().api, alice);
    const playlist = await createPlaylist(t().api, alice, deck);
    return { alice, deck, playlist };
  };
  const stored = async (user: TestUser, id: number) =>
    (await t().api.get(`/game/${id}`).set(user.auth).expect(200)).body.playlist as PlaylistFullDto;

  it('replaces name, description, both card lists and stats', async () => {
    const { alice, deck, playlist } = await setup();
    const [a, b, c] = deck.items.map((item) => item.id);
    const change = {
      name: 'New',
      description: 'Text',
      items: [c],
      deleted_items: [a, b],
      stats: STATS,
    };
    const { body } = await update(alice, playlist, change).expect(200);
    expect(body).toEqual({ ...playlist, ...change });
    expect(await stored(alice, playlist.id)).toEqual(body);
  });

  it('ignores deck_id: the deck of a playlist can not change', async () => {
    const { alice, playlist } = await setup();
    const other = await createDeck(t().api, alice, { name: 'Other' });
    const { body } = await update(alice, playlist, { deck_id: other.id }).expect(200);
    expect(body.deck_id).toBe(playlist.deck_id);
  });

  it("hides another user's playlist as 404 and keeps it", async () => {
    const { alice, playlist } = await setup();
    const bob = await signUp(t().api, 'bob');
    await update(bob, playlist, { name: 'Hijacked' }).expect(404);
    expect((await stored(alice, playlist.id)).name).toBe(playlist.name);
  });

  it('returns 404 for a missing playlist', async () => {
    const { alice, playlist } = await setup();
    await update(alice, { ...playlist, id: 999 }).expect(404);
  });

  it('returns 404 once the deck is gone or made private by its owner', async () => {
    const alice = await signUp(t().api, 'alice');
    const bob = await signUp(t().api, 'bob');
    const deck = await createDeck(t().api, alice, { isPublic: true });
    const gone = await createDeck(t().api, alice, { name: 'Gone', isPublic: true });
    const playlist = await createPlaylist(t().api, bob, deck);
    const orphan = await createPlaylist(t().api, bob, gone);
    await t().api.post('/deck/unpublish').set(alice.auth).send({ id: deck.id }).expect(200);
    await t().api.delete(`/deck/delete/${gone.id}`).set(alice.auth).expect(204);
    await update(bob, playlist).expect(404);
    await update(bob, orphan).expect(404);
  });

  it.each([
    ['a card repeated in items', (d: DeckFullDto) => ({ items: [d.items[0].id, d.items[0].id] })],
    ['a card in both lists', (d: DeckFullDto) => ({ deleted_items: [d.items[0].id] })],
    ['a card not in the deck', () => ({ items: [999] })],
    ['no stats', () => ({ stats: undefined })],
    ['null stats', () => ({ stats: null })],
    ['stats that are a string', () => ({ stats: 'none' })],
    ['a negative total_time', () => ({ stats: { ...STATS, total_time: -1 } })],
    ['a fractional play_count', () => ({ stats: { ...STATS, play_count: 1.5 } })],
    [
      'an item stat without success_count',
      () => ({
        stats: { ...STATS, item_stats: [{ id: 1, total_count: 1, last_play_is_success: true }] },
      }),
    ],
    [
      'a negative total_count',
      () => ({
        stats: {
          ...STATS,
          item_stats: [{ id: 1, total_count: -1, success_count: 0, last_play_is_success: false }],
        },
      }),
    ],
    ['item_stats that are not an array', () => ({ stats: { ...STATS, item_stats: {} } })],
    [
      'an item stat without last_play_is_success',
      () => ({ stats: { ...STATS, item_stats: [{ id: 1, total_count: 1, success_count: 1 }] } }),
    ],
    [
      'a last_play_is_success that is not a boolean',
      () => ({
        stats: {
          ...STATS,
          item_stats: [{ id: 1, total_count: 1, success_count: 1, last_play_is_success: 'yes' }],
        },
      }),
    ],
    ['an empty name', () => ({ name: '' })],
  ])('rejects %s with 400 and keeps the playlist', async (_, change) => {
    const { alice, deck, playlist } = await setup();
    await update(alice, playlist, { description: 'Changed', ...change(deck) }).expect(400);
    expect(await stored(alice, playlist.id)).toEqual(playlist);
  });

  it('rejects a body without id with 400', async () => {
    const { alice, playlist } = await setup();
    await update(alice, playlist, { id: undefined }).expect(400);
  });

  it('rejects a request without a token with 401', () =>
    t().api.post('/playlist/update').send({}).expect(401));
});
