import type { PlaylistFullDto } from '@repeater/shared';

type ItemStat = PlaylistFullDto['stats']['item_stats'][number];

/** `success_count / total_count` as `"75%"`, or `null` if the card was never practiced */
export function getSuccessRate(stat: ItemStat | undefined): string | null {
  if (!stat || stat.total_count <= 0) return null;
  return `${Math.round((stat.success_count / stat.total_count) * 100)}%`;
}
