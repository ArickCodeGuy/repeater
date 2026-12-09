import { useState } from 'react';
import { saveGameStats } from '../../utils/saveGameStats';
import { saveOnlineGameStats } from '../../utils/saveOnlineGameStats';
import type { GameSource, GameState, StatsSaveStatus } from './types';

/**
 * Saves the stats of a finished game: in this browser, or on the server for online playlists.
 * `status`: progress of the online save, `null` for local games or before the end
 */
export function useSaveGameStats(source: GameSource) {
  const [status, setStatus] = useState<StatsSaveStatus | null>(null);

  /** `elapsed`: session time, ms */
  const save = (game: GameState, elapsed: number) => {
    if (!source.online) {
      saveGameStats(game, elapsed);
      return;
    }
    setStatus('saving');
    void saveOnlineGameStats(source.playlist, game.answers, elapsed).then(
      (saved) => setStatus(saved ? 'saved' : 'failed'),
    );
  };

  return { save, status };
}
