import {
  shuffle,
  shuffleBySuccess,
  type DeckFullDto,
  type PlaylistFullDto,
} from '@repeater/shared';
import type { GameState } from '../views/GameView/types';
import type { ShuffleMode } from './getGameUrl';
import { getPlaylistItems } from './getPlaylistItems';

/**
 * Start of a game of `playlist` with its `deck`.
 * `playlist.items` keeps only the playable cards (see `getPlaylistItems`),
 * so `current_idx` always points to a card of `deck`. `shuffleMode` reorders them
 * for this game only; without it the saved order is played
 */
export function createGameState(
  playlist: PlaylistFullDto,
  deck: DeckFullDto,
  shuffleMode: ShuffleMode | null = null,
): GameState {
  const items = getPlaylistItems(playlist, [deck]).map((item) => item.id);
  const ordered = { ...playlist, items };
  if (shuffleMode === 'random') shuffle(ordered.items);
  if (shuffleMode === 'byHardness') shuffleBySuccess(ordered);
  return { playlist: ordered, deck, current_idx: 0, answers: new Map() };
}
