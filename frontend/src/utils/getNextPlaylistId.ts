import type { PlaylistFullDto } from '@repeater/shared';

/** Id for a new playlist: one above the highest existing id, starting at `1` */
export function getNextPlaylistId(
  playlists: Pick<PlaylistFullDto, 'id'>[],
): number {
  return Math.max(0, ...playlists.map((playlist) => playlist.id)) + 1;
}
