import { describe, expect, it } from 'vitest';
import { createDeck, createPlaylist, signUp, type TestUser } from './helpers/api';
import { useTestApp } from './helpers/setup';

describe('GET /user/info', () => {
  const t = useTestApp();
  const info = async (user: TestUser) =>
    (await t().api.get('/user/info').set(user.auth).expect(200)).body;

  it('is empty for a new user', async () => {
    const alice = await signUp(t().api);
    expect(await info(alice)).toEqual({ decks: [], playlists: [] });
  });

  it('lists saved decks (own and others) and own playlists by id, without cards or stats', async () => {
    const alice = await signUp(t().api, 'alice');
    const bob = await signUp(t().api, 'bob');
    const shared = await createDeck(t().api, alice, { name: 'Shared', isPublic: true });
    const own = await createDeck(t().api, bob, { name: 'Own' });
    await t().api.post(`/user-deck/${shared.id}`).set(bob.auth).expect(204);
    const playlist = await createPlaylist(t().api, bob, own);
    expect(await info(bob)).toEqual({
      decks: [
        { id: shared.id, name: 'Shared', description: '', is_public: true, user_id: alice.id },
        { id: own.id, name: 'Own', description: '', is_public: false, user_id: bob.id },
      ],
      playlists: [{ id: playlist.id, name: 'Playlist', description: '' }],
    });
  });

  it("does not show other users' decks or playlists", async () => {
    const alice = await signUp(t().api, 'alice');
    const bob = await signUp(t().api, 'bob');
    const deck = await createDeck(t().api, alice, { isPublic: true });
    await createPlaylist(t().api, alice, deck);
    expect(await info(bob)).toEqual({ decks: [], playlists: [] });
  });

  it('leaves out a saved deck made private by its owner, back once public again', async () => {
    const alice = await signUp(t().api, 'alice');
    const bob = await signUp(t().api, 'bob');
    const deck = await createDeck(t().api, alice, { isPublic: true });
    await t().api.post(`/user-deck/${deck.id}`).set(bob.auth).expect(204);
    await t().api.post('/deck/unpublish').set(alice.auth).send({ id: deck.id }).expect(200);
    expect((await info(bob)).decks).toEqual([]);
    await t().api.post('/deck/publish').set(alice.auth).send({ id: deck.id }).expect(200);
    expect((await info(bob)).decks).toHaveLength(1);
  });

  it('keeps showing own private decks', async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice);
    expect((await info(alice)).decks.map((d: { id: number }) => d.id)).toEqual([deck.id]);
  });

  it('rejects a request without a token with 401', () => t().api.get('/user/info').expect(401));
});
