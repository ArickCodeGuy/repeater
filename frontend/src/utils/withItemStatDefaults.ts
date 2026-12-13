import type { PlaylistItemStats } from '@repeater/shared';

/**
 * `stat` with `last_play_is_success`. Stats saved before it existed don't have it: then a guess
 * from the counts, exact when every answer was right (`true`) or wrong (`false`)
 */
export function withItemStatDefaults(
  stat: Omit<PlaylistItemStats, 'last_play_is_success'> &
    Partial<Pick<PlaylistItemStats, 'last_play_is_success'>>,
): PlaylistItemStats {
  const last =
    typeof stat.last_play_is_success === 'boolean'
      ? stat.last_play_is_success
      : stat.success_count === stat.total_count;
  return { ...stat, last_play_is_success: last };
}
