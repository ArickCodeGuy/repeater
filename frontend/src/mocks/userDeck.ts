import type { DeckItem, UserDeck } from '@repeater/shared';
import { capitalsDeckMock, wordsDeckMock } from './userLocalDecks';

type ItemStat = UserDeck['stats']['item_stats'][number];

const stat = (id: DeckItem['id'], success_count: number, total_count: number): ItemStat => ({
  id,
  success_count,
  total_count,
});

const [france, japan, italy, germany, spain, canada, australia, brazil, , turkey, kazakhstan] =
  capitalsDeckMock.items.map((item) => item.id);

/**
 * Mock of `UserDeck`: 8 cards drawn from `capitalsDeckMock` (of 12).
 * `germany` was deleted by the user. Stats cover several hardness buckets;
 * cards without stats count as hardness `0`.
 */
export const userDeckMock: UserDeck = {
  id: 1,
  name: 'My capitals',
  description: 'Capitals I keep forgetting',
  deck_id: capitalsDeckMock.id,
  items: [france, japan, italy, spain, canada, australia, brazil, kazakhstan],
  deleted_items: [germany],
  stats: {
    item_stats: [
      stat(france, 10, 10), // 1.0  -> last bucket
      stat(japan, 9, 10), // 0.9
      stat(italy, 5, 10), // 0.5
      stat(spain, 1, 4), // 0.25
      stat(canada, 0, 3), // 0.0
      stat(australia, 1, 5), // 0.2
      stat(turkey, 3, 3), // not in `items`: ignored
    ],
  },
};

const [apple, house, water, friend, book] = wordsDeckMock.items.map((item) => item.id);

/** Second mock: words deck, no stats yet, 2 cards deleted */
export const userWordsDeckMock: UserDeck = {
  id: 2,
  name: 'English words',
  description: wordsDeckMock.description,
  deck_id: wordsDeckMock.id,
  items: [apple, house, water],
  deleted_items: [friend, book],
  stats: { item_stats: [] },
};

/** Mock of the user's saved `UserDeck`s */
export const userDecksMock: UserDeck[] = [userDeckMock, userWordsDeckMock];
