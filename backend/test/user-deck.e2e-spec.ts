import { MAX_USER_DECKS } from '@repeater/shared';
import { describe, expect, it } from 'vitest';
import { createDeck, signUp, type TestUser } from './helpers/api';
import { useTestApp } from './helpers/setup';

describe('/user-deck/:id', () => {
  const t = useTestApp();
  const savedIds = async (user: TestUser) =>
    (
      (await t().api.get('/user/info').set(user.auth).expect(200)).body.decks as { id: number }[]
    ).map((deck) => deck.id);

  describe('POST (save a deck)', () => {
    it("saves another user's public deck once, even when sent twice", async () => {
      const alice = await signUp(t().api, 'alice');
      const bob = await signUp(t().api, 'bob');
      const deck = await createDeck(t().api, alice, { isPublic: true });
      await t().api.post(`/user-deck/${deck.id}`).set(bob.auth).expect(204);
      await t().api.post(`/user-deck/${deck.id}`).set(bob.auth).expect(204);
      expect(await savedIds(bob)).toEqual([deck.id]);
    });

    it("hides another user's private deck as 404, like a missing one", async () => {
      const alice = await signUp(t().api, 'alice');
      const bob = await signUp(t().api, 'bob');
      const deck = await createDeck(t().api, alice);
      await t().api.post(`/user-deck/${deck.id}`).set(bob.auth).expect(404);
      await t().api.post('/user-deck/999').set(bob.auth).expect(404);
      expect(await savedIds(bob)).toEqual([]);
    });

    it(`refuses a new deck over ${MAX_USER_DECKS} saved ones with 409`, async () => {
      const alice = await signUp(t().api, 'alice');
      const bob = await signUp(t().api, 'bob');
      const open = await createDeck(t().api, alice, { isPublic: true });
      for (let i = 0; i < MAX_USER_DECKS; i++) {
        await createDeck(t().api, bob, { name: `Deck ${i}`, items: [] });
      }
      await t().api.post(`/user-deck/${open.id}`).set(bob.auth).expect(409);
      expect(await savedIds(bob)).toHaveLength(MAX_USER_DECKS);
    });

    it('allows saving an already saved deck again at the limit', async () => {
      const bob = await signUp(t().api, 'bob');
      for (let i = 0; i < MAX_USER_DECKS; i++) {
        await createDeck(t().api, bob, { name: `Deck ${i}`, items: [] });
      }
      await t().api.post('/user-deck/1').set(bob.auth).expect(204);
    });
  });

  describe('DELETE (remove a saved deck)', () => {
    it('removes it from the saved decks; the deck itself stays', async () => {
      const alice = await signUp(t().api, 'alice');
      const deck = await createDeck(t().api, alice);
      await t().api.delete(`/user-deck/${deck.id}`).set(alice.auth).expect(204);
      expect(await savedIds(alice)).toEqual([]);
      await t().api.get(`/deck/full/${deck.id}`).set(alice.auth).expect(200);
    });

    it('returns 404 for a deck that is not saved', async () => {
      const alice = await signUp(t().api, 'alice');
      const bob = await signUp(t().api, 'bob');
      const deck = await createDeck(t().api, alice, { isPublic: true });
      await t().api.delete(`/user-deck/${deck.id}`).set(bob.auth).expect(404);
      await t().api.delete('/user-deck/999').set(bob.auth).expect(404);
    });

    it("does not touch other users' saved decks", async () => {
      const alice = await signUp(t().api, 'alice');
      const bob = await signUp(t().api, 'bob');
      const deck = await createDeck(t().api, alice, { isPublic: true });
      await t().api.post(`/user-deck/${deck.id}`).set(bob.auth).expect(204);
      await t().api.delete(`/user-deck/${deck.id}`).set(bob.auth).expect(204);
      expect(await savedIds(alice)).toEqual([deck.id]);
    });
  });

  it.each(['post', 'delete'] as const)('%s rejects a non-integer id with 400', async (method) => {
    const alice = await signUp(t().api);
    await t().api[method]('/user-deck/abc').set(alice.auth).expect(400);
  });

  it.each(['post', 'delete'] as const)(
    '%s rejects a request without a token with 401',
    async (method) => {
      await t().api[method]('/user-deck/1').expect(401);
    },
  );
});
