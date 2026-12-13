import type { DeckFullDto } from '@repeater/shared';
import { MAX_DECK_ITEMS } from '@repeater/shared';
import { describe, expect, it } from 'vitest';
import { card, cards, content, createDeck, signUp, type TestUser } from './helpers/api';
import { useTestApp } from './helpers/setup';

describe('POST /deck/update', () => {
  const t = useTestApp();
  const update = (user: TestUser, deck: DeckFullDto, change: object) =>
    t()
      .api.post('/deck/update')
      .set(user.auth)
      .send({ id: deck.id, name: deck.name, description: deck.description, ...change });
  const readDeck = async (user: TestUser, id: number) =>
    (await t().api.get(`/deck/full/${id}`).set(user.auth).expect(200)).body as DeckFullDto;

  it('changes name and description, keeps cards that are not listed', async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice);
    const { body } = await update(alice, deck, { name: 'New', description: 'Text' }).expect(200);
    expect(body).toMatchObject({ name: 'New', description: 'Text', items: deck.items });
  });

  it('creates new cards, updates listed ones and deletes delete_items in one go', async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice);
    const [first, second, third] = deck.items;
    const { body } = await update(alice, deck, {
      items: [card('Edited', 'Answer', first.id), card('New')],
      delete_items: [second.id],
    }).expect(200);
    expect(body.items).toEqual([
      { id: first.id, question: content('Edited'), answer: content('Answer') },
      third,
      { id: 4, question: content('New'), answer: content('New?') },
    ]);
    expect(await readDeck(alice, deck.id)).toEqual(body);
  });

  it('does not change is_public', async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice, { isPublic: true });
    const { body } = await update(alice, deck, { is_public: false }).expect(200);
    expect(body.is_public).toBe(true);
  });

  describe('rejects with 400 and changes nothing', () => {
    it.each([
      [
        'a card in both items and delete_items',
        (d: DeckFullDto) => ({
          items: [card('X', 'Y', d.items[0].id)],
          delete_items: [d.items[0].id],
        }),
      ],
      [
        'a card listed twice in items',
        (d: DeckFullDto) => ({
          items: [card('X', 'Y', d.items[0].id), card('Z', 'W', d.items[0].id)],
        }),
      ],
      [
        'a card listed twice in delete_items',
        (d: DeckFullDto) => ({
          delete_items: [d.items[0].id, d.items[0].id],
        }),
      ],
      [
        'a card of another deck in items',
        (_: DeckFullDto, other: DeckFullDto) => ({
          items: [card('X', 'Y', other.items[0].id)],
        }),
      ],
      [
        'a card of another deck in delete_items',
        (_: DeckFullDto, other: DeckFullDto) => ({
          delete_items: [other.items[0].id],
        }),
      ],
      ['a missing card in delete_items', () => ({ delete_items: [999] })],
      ['delete_items with 0', () => ({ delete_items: [0] })],
      ['null items', () => ({ items: null })],
      ['null delete_items', () => ({ delete_items: null })],
      [
        'an invalid card among valid changes',
        (d: DeckFullDto) => ({
          items: [card('Edited', 'A', d.items[0].id), { id: -1, question: 'bad', answer: 'bad' }],
        }),
      ],
    ])('%s', async (_, change) => {
      const alice = await signUp(t().api);
      const deck = await createDeck(t().api, alice);
      const other = await createDeck(t().api, alice, { name: 'Other' });
      await update(alice, deck, { name: 'Renamed', ...change(deck, other) }).expect(400);
      expect(await readDeck(alice, deck.id)).toEqual(deck);
      expect(await readDeck(alice, other.id)).toEqual(other);
    });
  });

  it(`refuses an update to more than ${MAX_DECK_ITEMS} cards with 400, keeping the deck`, async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice, { items: cards(MAX_DECK_ITEMS) });
    await update(alice, deck, { name: 'Renamed', items: [card('One more')] }).expect(400);
    const saved = await readDeck(alice, deck.id);
    expect(saved.name).toBe(deck.name);
    expect(saved.items).toHaveLength(MAX_DECK_ITEMS);
  });

  it(`allows adding a card to a full deck when another is deleted`, async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice, { items: cards(MAX_DECK_ITEMS) });
    const res = await update(alice, deck, {
      items: [card('Replacement')],
      delete_items: [deck.items[0].id],
    }).expect(200);
    expect(res.body.items).toHaveLength(MAX_DECK_ITEMS);
  });

  it("refuses another user's deck with 403", async () => {
    const alice = await signUp(t().api, 'alice');
    const bob = await signUp(t().api, 'bob');
    const deck = await createDeck(t().api, alice, { isPublic: true });
    await update(bob, deck, { name: 'Hijacked' }).expect(403);
    expect((await readDeck(alice, deck.id)).name).toBe(deck.name);
  });

  it('returns 404 for a missing deck', async () => {
    const alice = await signUp(t().api);
    await t()
      .api.post('/deck/update')
      .set(alice.auth)
      .send({ id: 999, name: 'Deck', description: '' })
      .expect(404);
  });

  it.each([
    ['no id', { name: 'Deck', description: '' }],
    ['id 0', { id: 0, name: 'Deck', description: '' }],
    ['no name', { id: 1, description: '' }],
  ])('rejects a body with %s with 400', async (_, body) => {
    const alice = await signUp(t().api);
    await createDeck(t().api, alice);
    await t().api.post('/deck/update').set(alice.auth).send(body).expect(400);
  });

  it('rejects a request without a token with 401', () =>
    t().api.post('/deck/update').send({ id: 1, name: 'Deck', description: '' }).expect(401));
});
