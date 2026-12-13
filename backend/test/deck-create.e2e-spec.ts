import { MAX_DECK_ITEMS, MAX_USER_DECKS } from '@repeater/shared';
import { describe, expect, it } from 'vitest';
import { card, cards, content, createDeck, signUp, type Headers } from './helpers/api';
import { useTestApp } from './helpers/setup';

describe('POST /deck/create', () => {
  const t = useTestApp();
  const create = (auth: Headers, body: object) => t().api.post('/deck/create').set(auth).send(body);

  it('creates a private deck of the user with its cards, ordered by id', async () => {
    const alice = await signUp(t().api);
    const { body } = await create(alice.auth, {
      name: 'Capitals',
      description: 'Of the world',
      items: [card('France', 'Paris'), card('Japan', 'Tokyo')],
    }).expect(201);
    expect(body).toEqual({
      id: 1,
      name: 'Capitals',
      description: 'Of the world',
      is_public: false,
      user_id: alice.id,
      items: [
        { id: 1, question: content('France'), answer: content('Paris') },
        { id: 2, question: content('Japan'), answer: content('Tokyo') },
      ],
    });
  });

  it('creates a deck without items when they are left out', async () => {
    const alice = await signUp(t().api);
    const { body } = await create(alice.auth, { name: 'Empty', description: '' }).expect(201);
    expect(body.items).toEqual([]);
  });

  it("saves the new deck to the user's decks", async () => {
    const alice = await signUp(t().api);
    const deck = await createDeck(t().api, alice);
    const { body } = await t().api.get('/user/info').set(alice.auth).expect(200);
    expect(body.decks.map((d: { id: number }) => d.id)).toEqual([deck.id]);
  });

  it('rejects a request without a token with 401', () =>
    t().api.post('/deck/create').send({ name: 'Deck', description: '' }).expect(401));

  it.each([
    ['an existing item id', [card('A', 'B', 5)]],
    ['an item id below -1', [card('A', 'B', -2)]],
    ['a question that is not JSON', [{ id: -1, question: 'plain', answer: content('B') }]],
    [
      'a question that is JSON but no object',
      [{ id: -1, question: '"text"', answer: content('B') }],
    ],
    ['an answer longer than 10 000 characters', [card('A', 'x'.repeat(10_000))]],
    ['an item without answer', [{ id: -1, question: content('A') }]],
    ['items that are not an array', 'not-an-array'],
    ['null items', null],
    ['a null item', [null]],
    [`more than ${MAX_DECK_ITEMS} items`, cards(MAX_DECK_ITEMS + 1)],
  ])('rejects %s with 400 and creates nothing', async (_, items) => {
    const alice = await signUp(t().api);
    await create(alice.auth, { name: 'Deck', description: '', items }).expect(400);
    expect(await t().db.query('SELECT id FROM "Deck"')).toEqual([]);
  });

  it(`accepts exactly ${MAX_DECK_ITEMS} items, and content of 10 000 characters`, async () => {
    const alice = await signUp(t().api);
    // `content('')` is 26 characters of JSON around the text
    const long = { id: -1, question: content('x'.repeat(10_000 - 26)), answer: content('A') };
    expect(long.question).toHaveLength(10_000);
    const items = [...cards(MAX_DECK_ITEMS - 1), long];
    const res = await create(alice.auth, { name: 'Full', description: '', items }).expect(201);
    expect(res.body.items).toHaveLength(MAX_DECK_ITEMS);
  });

  it.each([
    ['an empty name', { name: '', description: '' }],
    ['a name of 201 characters', { name: 'n'.repeat(201), description: '' }],
    ['a description of 2001 characters', { name: 'Deck', description: 'd'.repeat(2001) }],
    ['no description', { name: 'Deck' }],
    ['no name', { description: '' }],
  ])('rejects %s with 400', async (_, body) => {
    const alice = await signUp(t().api);
    await create(alice.auth, body).expect(400);
  });

  it('accepts a name of 200 and a description of 2000 characters', async () => {
    const alice = await signUp(t().api);
    await create(alice.auth, { name: 'n'.repeat(200), description: 'd'.repeat(2000) }).expect(201);
  });

  it('lets only one of several simultaneous requests take the last free slot', async () => {
    const alice = await signUp(t().api);
    for (let i = 0; i < MAX_USER_DECKS - 1; i++) {
      await createDeck(t().api, alice, { name: `Deck ${i}`, items: [] });
    }
    const results = await Promise.all(
      [1, 2, 3].map((i) => create(alice.auth, { name: `Race ${i}`, description: '' })),
    );
    expect(results.map((res) => res.status).sort()).toEqual([201, 409, 409]);
    const [{ count }] = await t().db.query('SELECT count(*)::int AS count FROM "Deck"');
    expect(count).toBe(MAX_USER_DECKS);
  });

  it(`refuses a deck over ${MAX_USER_DECKS} saved decks with 409 and creates nothing`, async () => {
    const alice = await signUp(t().api);
    for (let i = 0; i < MAX_USER_DECKS; i++) {
      await createDeck(t().api, alice, { name: `Deck ${i}`, items: [] });
    }
    await create(alice.auth, { name: 'One too many', description: '' }).expect(409);
    const [{ count }] = await t().db.query('SELECT count(*)::int AS count FROM "Deck"');
    expect(count).toBe(MAX_USER_DECKS);
  });
});
