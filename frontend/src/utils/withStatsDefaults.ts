import type { PlaylistFullDto } from '@repeater/shared';
import { createEmptyStats } from './createEmptyStats';

/**
 * `playlist` with every stats field present. Playlists saved before
 * `total_time` and `play_count` existed don't have them
 */
export function withStatsDefaults(playlist: PlaylistFullDto): PlaylistFullDto {
  return { ...playlist, stats: { ...createEmptyStats(), ...playlist.stats } };
}
