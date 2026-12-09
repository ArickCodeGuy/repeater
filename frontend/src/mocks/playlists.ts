import type { DeckItem, PlaylistFullDto } from '@repeater/shared';
import { createEmptyStats } from '../utils/createEmptyStats';
import { capitalsDeckMock, wordsDeckMock } from './localDecks';

type ItemStat = PlaylistFullDto['stats']['item_stats'][number];

const stat = (
  id: DeckItem['id'],
  success_count: number,
  total_count: number,
): ItemStat => ({
  id,
  success_count,
  total_count,
});

const [
  france,
  japan,
  italy,
  germany,
  spain,
  canada,
  australia,
  brazil,
  ,
  turkey,
  kazakhstan,
] = capitalsDeckMock.items.map((item) => item.id);

/**
 * Mock of `PlaylistFullDto`: 8 cards drawn from `capitalsDeckMock` (of 12).
 * `germany` was deleted by the user. Stats cover several success-rate buckets;
 * cards without stats count as success rate `0`.
 */
export const playlistMock: PlaylistFullDto = {
  id: -2,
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
    total_time: 25 * 60 * 1000,
    play_count: 3,
  },
};

const [apple, house, water, friend, book] = wordsDeckMock.items.map(
  (item) => item.id,
);

/** Second mock: words deck, no stats yet, 2 cards deleted */
export const wordsPlaylistMock: PlaylistFullDto = {
  id: -3,
  name: 'English words',
  description: wordsDeckMock.description,
  deck_id: wordsDeckMock.id,
  items: [apple, house, water],
  deleted_items: [friend, book],
  stats: createEmptyStats(),
};

/** Mock of the user's saved `PlaylistFullDto`s */
export const playlistsMock: PlaylistFullDto[] = [
  playlistMock,
  wordsPlaylistMock,
];
