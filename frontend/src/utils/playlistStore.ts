import type { PlaylistFullDto, PlaylistUpdateDto } from '@repeater/shared';
import { gameController } from '../api/gameController';
import { playlistController } from '../api/playlistController';
import {
  addPlaylist,
  findPlaylist,
  savePlaylist,
} from '../storage/playlistsStorage';
import { createEmptyStats } from './createEmptyStats';

/** Fields of the playlist form; the deck never changes */
export type PlaylistChanges = Pick<
  PlaylistUpdateDto,
  'name' | 'description' | 'items' | 'deleted_items'
>;

/** The server's current version: stats may have changed since the page opened (a game elsewhere) */
const fetchStored = async (id: number) =>
  (await gameController.get(id)).playlist;

/** Saves the form to online playlist `id`, keeping the stats stored on the server */
export async function saveOnlinePlaylist(
  id: number,
  changes: PlaylistChanges,
): Promise<PlaylistFullDto> {
  const { stats } = await fetchStored(id);
  return playlistController.update({ id, ...changes, stats });
}

/** Deletes the practice stats of online playlist `id`, play count and time included */
export async function resetOnlinePlaylistStats(
  id: number,
): Promise<PlaylistFullDto> {
  const { name, description, items, deleted_items } = await fetchStored(id);
  return playlistController.update({
    id,
    name,
    description,
    items,
    deleted_items,
    stats: createEmptyStats(),
  });
}

/**
 * Stores the form of a playlist and resolves with the stored playlist:
 * on the server when `online`, otherwise in this browser (a new one when `isCreate`).
 * Throws if it could not be stored
 */
export async function storePlaylist(
  playlist: PlaylistFullDto,
  changes: PlaylistChanges,
  { isCreate, online }: { isCreate: boolean; online: boolean },
): Promise<PlaylistFullDto> {
  if (online) return saveOnlinePlaylist(playlist.id, changes);
  if (isCreate) return addPlaylist({ ...playlist, ...changes });
  // Read again: stats may have changed since the page opened
  const stored = { ...(findPlaylist(playlist.id) ?? playlist), ...changes };
  savePlaylist(stored);
  return stored;
}

/** Deletes the practice stats of the stored playlist, on the server when `online`. Resolves with the empty stats */
export async function resetPlaylistStats(
  id: number,
  online: boolean,
): Promise<PlaylistFullDto['stats']> {
  if (online) return (await resetOnlinePlaylistStats(id)).stats;
  const empty = createEmptyStats();
  const stored = findPlaylist(id);
  if (stored) savePlaylist({ ...stored, stats: empty });
  return empty;
}
