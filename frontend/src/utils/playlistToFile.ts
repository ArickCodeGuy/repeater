import type { DeckFullDto, PlaylistFullDto } from '@repeater/shared';
import type { DeckFile } from '../types';
import { deckToFile } from './deckToFile';
import { getDeckItemsByIds } from './getDeckItemsByIds';

/**
 * Playlist as written by "Download as JSON": a deck file (as "Create from file" reads it) named
 * after the playlist, with its added cards from `deck` in playlist order. Stats are not included
 */
export function playlistToFile(
  playlist: PlaylistFullDto,
  deck: DeckFullDto,
): DeckFile {
  return deckToFile({
    ...deck,
    name: playlist.name,
    description: playlist.description,
    items: getDeckItemsByIds(deck, playlist.items),
  });
}
