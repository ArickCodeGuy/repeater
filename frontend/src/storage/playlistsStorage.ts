import type { PlaylistDto } from '@repeater/shared';
import { playlistsMock } from '../mocks/playlists';
import { getNextPlaylistId } from '../utils/getNextPlaylistId';
import { readStorage } from '../utils/readStorage';
import { replaceById } from '../utils/replaceById';
import { writeStorage } from '../utils/writeStorage';

const PLAYLISTS_KEY = 'repeater:playlists';

/** Fired on `window` after playlists are written. See `useStoredPlaylists` */
export const PLAYLISTS_CHANGED_EVENT = 'repeater:playlists-changed';

/** Saved playlists. In dev, mocks are shown until something is saved */
export function readPlaylists(): PlaylistDto[] {
  const fallback = import.meta.env.DEV ? playlistsMock : [];
  return readStorage<PlaylistDto[]>(PLAYLISTS_KEY, fallback, Array.isArray);
}

export function writePlaylists(playlists: PlaylistDto[]): boolean {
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
): PlaylistDto | undefined {
  return readPlaylists().find((playlist) => String(playlist.id) === String(id));
}

/** Saves `draft` as a new playlist under the next free id. Returns the saved playlist */
export function addPlaylist(draft: PlaylistDto): PlaylistDto {
  const playlists = readPlaylists();
  const playlist = { ...draft, id: getNextPlaylistId(playlists) };
  writePlaylists([...playlists, playlist]);
  return playlist;
}

/** Replaces the stored playlist with the same `id` (or adds it) */
export function savePlaylist(playlist: PlaylistDto): boolean {
  return writePlaylists(replaceById(readPlaylists(), playlist));
}
