import { describe, expect, it } from 'vitest';
import { createDeck, createPlaylist, signUp } from './helpers/api';
import { useTestApp } from './helpers/setup';

describe('DELETE /deck/delete/:id', () => {
  const t = useTestApp();
  const count = async (table: string) =>
    (await t().db.query(`SELECT count(*)::int AS n FROM "${table}"`))[0].n as number;

  it('deletes the deck with its cards and returns 204', async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice);
    const kept = await createDeck(t().api, alice, { name: 'Kept' });
    await t().api.delete(`/deck/delete/${deck.id}`).set(alice.auth).expect(204);
    await t().api.get(`/deck/full/${deck.id}`).set(alice.auth).expect(404);
    expect(await count('DeckItem')).toBe(kept.items.length);
  });

  it("removes it from every user's saved decks", async () => {
    const alice = await signUp(t().api, 'alice');
    const bob = await signUp(t().api, 'bob');
    const deck = await createDeck(t().api, alice, { isPublic: true });
    await t().api.post(`/user-deck/${deck.id}`).set(bob.auth).expect(204);
    await t().api.delete(`/deck/delete/${deck.id}`).set(alice.auth).expect(204);
    expect(await count('UserDeck')).toBe(0);
    const { body } = await t().api.get('/user/info').set(bob.auth).expect(200);
    expect(body.decks).toEqual([]);
  });

  it('keeps playlists of the deck, which then can not be played', async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice);
    const playlist = await createPlaylist(t().api, alice, deck);
    await t().api.delete(`/deck/delete/${deck.id}`).set(alice.auth).expect(204);
    expect(await count('Playlist')).toBe(1);
    await t().api.get(`/game/${playlist.id}`).set(alice.auth).expect(404);
  });

  it("refuses another user's deck with 403 and keeps it", async () => {
    const alice = await signUp(t().api, 'alice');
    const bob = await signUp(t().api, 'bob');
    const deck = await createDeck(t().api, alice, { isPublic: true });
    await t().api.delete(`/deck/delete/${deck.id}`).set(bob.auth).expect(403);
    expect(await count('Deck')).toBe(1);
  });

  it('returns 404 for a missing or already deleted deck', async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice);
    await t().api.delete(`/deck/delete/${deck.id}`).set(alice.auth).expect(204);
    await t().api.delete(`/deck/delete/${deck.id}`).set(alice.auth).expect(404);
    await t().api.delete('/deck/delete/999').set(alice.auth).expect(404);
  });

  it.each(['abc', '1.5'])('rejects id "%s" with 400', async (id) => {
    const alice = await signUp(t().api);
    await t().api.delete(`/deck/delete/${id}`).set(alice.auth).expect(400);
  });

  it('rejects a request without a token with 401', () =>
    t().api.delete('/deck/delete/1').expect(401));
});
