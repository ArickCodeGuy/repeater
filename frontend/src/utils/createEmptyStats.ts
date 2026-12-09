import type { PlaylistFullDto } from '@repeater/shared';

/** Stats of a playlist that was never played */
export function createEmptyStats(): PlaylistFullDto['stats'] {
  return { item_stats: [], total_time: 0, play_count: 0 };
}
