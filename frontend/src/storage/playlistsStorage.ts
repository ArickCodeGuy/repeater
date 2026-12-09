import type { PlaylistFullDto } from '@repeater/shared';
import { playlistsMock } from '../mocks/playlists';
import { getNextPlaylistId } from '../utils/getNextPlaylistId';
import { readStorage } from '../utils/readStorage';
import { withStatsDefaults } from '../utils/withStatsDefaults';
import { putFirst } from '../utils/putFirst';
import { writeStorage } from '../utils/writeStorage';

const PLAYLISTS_KEY = 'repeater:playlists';

/** Fired on `window` after playlists are written. See `useStoredPlaylists` */
export const PLAYLISTS_CHANGED_EVENT = 'repeater:playlists-changed';

/** Saved playlists. In dev, mocks are shown until something is saved */
export function readPlaylists(): PlaylistFullDto[] {
  const fallback = import.meta.env.DEV ? playlistsMock : [];
  const playlists = readStorage<PlaylistFullDto[]>(
    PLAYLISTS_KEY,
    fallback,
    Array.isArray,
  );
  return playlists.map(withStatsDefaults);
}

export function writePlaylists(playlists: PlaylistFullDto[]): boolean {
  const written = writeStorage(PLAYLISTS_KEY, playlists);
  window.dispatchEvent(new Event(PLAYLISTS_CHANGED_EVENT));
  return written;
}

/** Deletes playlist `id` with its stats */
export function removePlaylist(id: number): boolean {
  return writePlaylists(
    readPlaylists().filter((playlist) => playlist.id !== id),
  );
}

export function findPlaylist(
  id: string | number | undefined,
): PlaylistFullDto | undefined {
  return readPlaylists().find((playlist) => String(playlist.id) === String(id));
}

/** Saves `draft` as a new playlist under the next free id, first in the list */
export function addPlaylist(draft: PlaylistFullDto): PlaylistFullDto {
  const playlists = readPlaylists();
  const playlist = { ...draft, id: getNextPlaylistId(playlists) };
  writePlaylists([playlist, ...playlists]);
  return playlist;
}

/** Saves `playlist` first in the list, replacing the one with the same `id` */
export function savePlaylist(playlist: PlaylistFullDto): boolean {
  return writePlaylists(putFirst(readPlaylists(), playlist));
}
