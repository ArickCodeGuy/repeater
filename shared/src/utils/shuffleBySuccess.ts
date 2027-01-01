import type { DeckItem } from '../deck.js';
import type { PlaylistFullDto } from '../playlist.js';
import { getSuccessBucket } from './getSuccessBucket.js';
import { shuffle } from './shuffle.js';

const BUCKET_COUNT = 10;

/**
 * Reorders `playlist.items` in place by success rate (`success_count / total_count`, default `0`),
 * least successful first.
 * Items are split into 10 buckets (`0.0–0.1` … `0.9–1.0`), each bucket is shuffled,
 * and buckets are concatenated from `0` to `1`.
 * Nothing but `playlist.items` is modified.
 *
 * @param random Returns a number in `[0, 1)`. Override for deterministic tests.
 */
export const shuffleBySuccess = (
  playlist: PlaylistFullDto,
  random: () => number = Math.random,
): void => {
  const stats = new Map(
    playlist.stats.item_stats.map((stat) => [stat.id, stat]),
  );
  const buckets: DeckItem['id'][][] = Array.from(
    { length: BUCKET_COUNT },
    () => [],
  );

  for (const id of playlist.items) {
    buckets[getSuccessBucket(stats.get(id), BUCKET_COUNT)].push(id);
  }

  const ordered = buckets.flatMap((bucket) => shuffle(bucket, random));
  playlist.items.splice(0, playlist.items.length, ...ordered);
};
