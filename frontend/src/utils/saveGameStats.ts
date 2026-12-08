import {
  showSuccessAlert,
  showWarningAlert,
} from '../components/Alert/showAlert';
import { findPlaylist, savePlaylist } from '../storage/playlistsStorage';
import type { GameState } from '../views/GameView/types';
import { addAnswersToStats } from './addAnswersToStats';
import { getGameSummary } from './getGameSummary';

/** Adds the game's answers to the stored playlist's stats and shows the result */
export function saveGameStats(game: GameState): void {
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
    stats: addAnswersToStats(stored.stats, game.answers),
  });

  const { success, shown } = getGameSummary(game.answers);
  showSuccessAlert({
    title: 'Stats saved',
    content: `${success} of ${shown} cards correct`,
  });
}
