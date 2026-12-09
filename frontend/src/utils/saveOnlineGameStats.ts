import type { PlaylistFullDto } from '@repeater/shared';
import { playlistController } from '../api/playlistController';
import {
  errorToMessage,
  showErrorAlert,
  showSuccessAlert,
} from '../components/Alert/showAlert';
import type { GameState } from '../views/GameView/types';
import { addGameToStats } from './addGameToStats';
import { getGameSummary } from './getGameSummary';

/**
 * Adds the finished game to the online playlist's stats on the server.
 * `playlist`: as fetched for the game (all its cards, not only the playable ones).
 * Shows the result; resolves with whether it was saved
 */
export async function saveOnlineGameStats(
  playlist: PlaylistFullDto,
  answers: GameState['answers'],
  elapsed: number,
): Promise<boolean> {
  const { id, name, description, items, deleted_items } = playlist;
  try {
    await playlistController.update({
      id,
      name,
      description,
      items,
      deleted_items,
      stats: addGameToStats(playlist.stats, answers, elapsed),
    });
  } catch (err) {
    showErrorAlert({
      title: 'Stats not saved',
      content: errorToMessage(err),
    });
    return false;
  }
  const { success, shown } = getGameSummary(answers);
  showSuccessAlert({
    title: 'Stats saved online',
    content: `${success} of ${shown} cards correct`,
  });
  return true;
}
