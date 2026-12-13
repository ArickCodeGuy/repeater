import type { PlaylistItemStats } from '@repeater/shared';

/** Whether the last answer of the card was right: `"Yes"`, `"No"`, or `null` if never practiced */
export function getLastPlaySuccess(
  stat: PlaylistItemStats | undefined,
): string | null {
  if (!stat || stat.total_count <= 0) return null;
  return stat.last_play_is_success ? 'Yes' : 'No';
}
