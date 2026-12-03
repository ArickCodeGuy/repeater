import type { Playlist } from '@repeater/shared';
import { playlistsMock } from '../mocks/playlists';
import { readStorage } from '../utils/readStorage';
import { replaceById } from '../utils/replaceById';
import { writeStorage } from '../utils/writeStorage';

const PLAYLISTS_KEY = 'repeater:playlists';

/** Saved playlists. In dev, mocks are shown until something is saved */
export function readPlaylists(): Playlist[] {
  const fallback = import.meta.env.DEV ? playlistsMock : [];
  return readStorage<Playlist[]>(PLAYLISTS_KEY, fallback, Array.isArray);
}

export function writePlaylists(playlists: Playlist[]): boolean {
  return writeStorage(PLAYLISTS_KEY, playlists);
}

export function findPlaylist(id: string | number | undefined): Playlist | undefined {
  return readPlaylists().find((playlist) => String(playlist.id) === String(id));
}

/** Replaces the stored playlist with the same `id` (or adds it) */
export function savePlaylist(playlist: Playlist): boolean {
  return writePlaylists(replaceById(readPlaylists(), playlist));
}
