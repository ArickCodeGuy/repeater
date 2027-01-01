import type { PlaylistFullDto } from '../playlist.js';

type ItemStat = PlaylistFullDto['stats']['item_stats'][number];

/**
 * Bucket index `0..bucketCount-1` for success rate `success_count / total_count`.
 * Bucket `i` covers `[i / bucketCount, (i + 1) / bucketCount)`; success rate `1` goes to the last one.
 * No stats or `total_count === 0` means success rate `0`.
 * Uses integer math, so e.g. `3 / 10` always lands in bucket `3`.
 */
export const getSuccessBucket = (
  stat: ItemStat | undefined,
  bucketCount = 10,
): number => {
  if (!stat || stat.total_count <= 0) return 0;
  const bucket = Math.floor(
    (stat.success_count * bucketCount) / stat.total_count,
  );
  return Math.min(Math.max(bucket, 0), bucketCount - 1);
};
