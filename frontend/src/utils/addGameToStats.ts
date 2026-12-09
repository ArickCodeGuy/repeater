import type { PlaylistFullDto } from '@repeater/shared';
import type { GameState } from '../views/GameView/types';
import { addAnswersToStats } from './addAnswersToStats';

/** `stats` after a finished game: its answers, its time (`elapsed`, ms) and one more play */
export function addGameToStats(
  stats: PlaylistFullDto['stats'],
  answers: GameState['answers'],
  elapsed: number,
): PlaylistFullDto['stats'] {
  return {
    ...addAnswersToStats(stats, answers),
    total_time: stats.total_time + Math.max(0, Math.round(elapsed)),
    play_count: stats.play_count + 1,
  };
}
