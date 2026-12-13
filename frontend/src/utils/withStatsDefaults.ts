import type { PlaylistFullDto } from '@repeater/shared';
import { createEmptyStats } from './createEmptyStats';
import { withItemStatDefaults } from './withItemStatDefaults';

/**
 * `playlist` with every stats field present. Playlists saved before `total_time`,
 * `play_count` or `last_play_is_success` existed don't have them
 */
export function withStatsDefaults(playlist: PlaylistFullDto): PlaylistFullDto {
  const stats = { ...createEmptyStats(), ...playlist.stats };
  return {
    ...playlist,
    stats: { ...stats, item_stats: stats.item_stats.map(withItemStatDefaults) },
  };
}
