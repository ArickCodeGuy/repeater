import { describe, expect, it } from 'vitest';
import { createDeck, createPlaylist, signUp } from './helpers/api';
import { useTestApp } from './helpers/setup';

describe('DELETE /playlist/delete/:id', () => {
  const t = useTestApp();

  it('deletes the playlist with its stats; its deck stays', async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice);
    const playlist = await createPlaylist(t().api, alice, deck);
    const kept = await createPlaylist(t().api, alice, deck, { name: 'Kept' });
    await t().api.delete(`/playlist/delete/${playlist.id}`).set(alice.auth).expect(204);
    const { body } = await t().api.get('/user/info').set(alice.auth).expect(200);
    expect(body.playlists.map((p: { id: number }) => p.id)).toEqual([kept.id]);
    await t().api.get(`/deck/full/${deck.id}`).set(alice.auth).expect(200);
  });

  it('returns 404 when deleted twice or missing', async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice);
    const playlist = await createPlaylist(t().api, alice, deck);
    await t().api.delete(`/playlist/delete/${playlist.id}`).set(alice.auth).expect(204);
    await t().api.delete(`/playlist/delete/${playlist.id}`).set(alice.auth).expect(404);
    await t().api.delete('/playlist/delete/999').set(alice.auth).expect(404);
  });

  it("hides another user's playlist as 404 and keeps it", async () => {
    const alice = await signUp(t().api, 'alice');
    const bob = await signUp(t().api, 'bob');
    const deck = await createDeck(t().api, alice);
    const playlist = await createPlaylist(t().api, alice, deck);
    await t().api.delete(`/playlist/delete/${playlist.id}`).set(bob.auth).expect(404);
    await t().api.get(`/game/${playlist.id}`).set(alice.auth).expect(200);
  });

  it.each(['abc', '1.5'])('rejects id "%s" with 400', async (id) => {
    const alice = await signUp(t().api);
    await t().api.delete(`/playlist/delete/${id}`).set(alice.auth).expect(400);
  });

  it('rejects a request without a token with 401', () =>
    t().api.delete('/playlist/delete/1').expect(401));
});
