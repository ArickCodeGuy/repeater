import type { DeckItem } from '../deck.js';
import type { UserDeck } from '../userDeck.js';
import { getHardnessBucket } from './getHardnessBucket.js';
import { shuffle } from './shuffle.js';

const BUCKET_COUNT = 10;

/**
 * Reorders `userDeck.items` in place by hardness (`success_count / total_count`, default `0`).
 * Items are split into 10 buckets (`0.0–0.1` … `0.9–1.0`), each bucket is shuffled,
 * and buckets are concatenated from `0` to `1`.
 * Nothing but `userDeck.items` is modified.
 *
 * @param random Returns a number in `[0, 1)`. Override for deterministic tests.
 */
export const shuffleByHardness = (
  userDeck: UserDeck,
  random: () => number = Math.random,
): void => {
  const stats = new Map(userDeck.stats.item_stats.map((stat) => [stat.id, stat]));
  const buckets: DeckItem['id'][][] = Array.from({ length: BUCKET_COUNT }, () => []);

  for (const id of userDeck.items) {
    buckets[getHardnessBucket(stats.get(id), BUCKET_COUNT)].push(id);
  }

  const ordered = buckets.flatMap((bucket) => shuffle(bucket, random));
  userDeck.items.splice(0, userDeck.items.length, ...ordered);
};
