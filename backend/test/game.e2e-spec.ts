import { describe, expect, it } from 'vitest';
import { createDeck, createPlaylist, signUp } from './helpers/api';
import { useTestApp } from './helpers/setup';

describe('GET /game/:playlist_id', () => {
  const t = useTestApp();

  it('returns the playlist with its whole deck', async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice);
    const playlist = await createPlaylist(t().api, alice, deck, { items: [deck.items[0].id] });
    const { body } = await t().api.get(`/game/${playlist.id}`).set(alice.auth).expect(200);
    expect(body).toEqual({ playlist, deck });
  });

  it("works for another user's public deck", async () => {
    const alice = await signUp(t().api, 'alice');
    const bob = await signUp(t().api, 'bob');
    const deck = await createDeck(t().api, alice, { isPublic: true });
    const playlist = await createPlaylist(t().api, bob, deck);
    const { body } = await t().api.get(`/game/${playlist.id}`).set(bob.auth).expect(200);
    expect(body.deck).toEqual(deck);
  });

  it('shows deck changes made after the playlist was created', async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice);
    const playlist = await createPlaylist(t().api, alice, deck);
    await t()
      .api.post('/deck/update')
      .set(alice.auth)
      .send({ id: deck.id, name: 'Renamed', description: '' })
      .expect(200);
    const { body } = await t().api.get(`/game/${playlist.id}`).set(alice.auth).expect(200);
    expect(body.deck.name).toBe('Renamed');
  });

  it("hides another user's playlist as 404, like a missing one", async () => {
    const alice = await signUp(t().api, 'alice');
    const bob = await signUp(t().api, 'bob');
    const deck = await createDeck(t().api, alice);
    const playlist = await createPlaylist(t().api, alice, deck);
    await t().api.get(`/game/${playlist.id}`).set(bob.auth).expect(404);
    await t().api.get('/game/999').set(bob.auth).expect(404);
  });

  it('returns 404 once the deck is made private by its owner, 200 again once public', async () => {
    const alice = await signUp(t().api, 'alice');
    const bob = await signUp(t().api, 'bob');
    const deck = await createDeck(t().api, alice, { isPublic: true });
    const playlist = await createPlaylist(t().api, bob, deck);
    await t().api.post('/deck/unpublish').set(alice.auth).send({ id: deck.id }).expect(200);
    await t().api.get(`/game/${playlist.id}`).set(bob.auth).expect(404);
    await t().api.post('/deck/publish').set(alice.auth).send({ id: deck.id }).expect(200);
    await t().api.get(`/game/${playlist.id}`).set(bob.auth).expect(200);
  });

  it.each(['abc', '1.5'])('rejects id "%s" with 400', async (id) => {
    const alice = await signUp(t().api);
    await t().api.get(`/game/${id}`).set(alice.auth).expect(400);
  });

  it('rejects a request without a token with 401', () => t().api.get('/game/1').expect(401));
});
