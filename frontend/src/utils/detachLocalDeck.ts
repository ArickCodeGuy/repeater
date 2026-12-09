import {
  findLocalDeck,
  readLocalDecks,
  replaceLocalDeck,
} from '../storage/localDecksStorage';
import { readPlaylists, writePlaylists } from '../storage/playlistsStorage';
import { getNextLocalDeckId } from './getNextLocalDeckId';
import { remapPlaylistsToDeck } from './remapPlaylistsToDeck';

/**
 * Turns the stored copy of deck `id` (deleted from the server) into a never-published
 * local deck: a new local id, no owner. Its playlists move along. Nothing if not stored
 */
export function detachLocalDeck(id: number): void {
  const deck = findLocalDeck(id);
  if (!deck) return;
  const local = {
    ...deck,
    id: getNextLocalDeckId(readLocalDecks()),
    user_id: null,
    is_public: false,
  };
  replaceLocalDeck(id, local);
  writePlaylists(remapPlaylistsToDeck(readPlaylists(), deck, local));
}
