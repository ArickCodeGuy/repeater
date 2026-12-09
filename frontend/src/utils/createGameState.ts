import type { LocalDecks, PlaylistFullDto } from '@repeater/shared';
import type { GameState } from '../views/GameView/types';
import { getPlaylistItems } from './getPlaylistItems';

/**
 * Start of a game of `playlist`, or `null` if its deck is not stored.
 * `playlist.items` keeps only the playable cards (see `getPlaylistItems`),
 * so `current_idx` always points to a card of `deck`
 */
export function createGameState(
  playlist: PlaylistFullDto | undefined,
  localDecks: LocalDecks,
): GameState | null {
  const deck = playlist && localDecks.find((d) => d.id === playlist.deck_id);
  if (!playlist || !deck) return null;

  const items = getPlaylistItems(playlist, localDecks).map((item) => item.id);
  return {
    playlist: { ...playlist, items },
    deck,
    current_idx: 0,
    answers: new Map(),
  };
}
