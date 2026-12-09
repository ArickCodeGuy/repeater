import {
  showSuccessAlert,
  showWarningAlert,
} from '../components/Alert/showAlert';
import { findPlaylist, savePlaylist } from '../storage/playlistsStorage';
import type { GameState } from '../views/GameView/types';
import { addGameToStats } from './addGameToStats';
import { getGameSummary } from './getGameSummary';

/**
 * Adds the finished game to the stored playlist's stats: answers, time (`elapsed`, ms)
 * and one more play. Shows the result
 */
export function saveGameStats(game: GameState, elapsed: number): void {
  // Read again: `game.playlist` has only the playable cards in `items`
  const stored = findPlaylist(game.playlist.id);
  if (!stored) {
    showWarningAlert({
      title: 'Stats not saved',
      content: 'Playlist not found',
    });
    return;
  }
  savePlaylist({
    ...stored,
    stats: addGameToStats(stored.stats, game.answers, elapsed),
  });

  const { success, shown } = getGameSummary(game.answers);
  showSuccessAlert({
    title: 'Stats saved',
    content: `${success} of ${shown} cards correct`,
  });
}
