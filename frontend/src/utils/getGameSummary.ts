import type { GameState } from '../views/GameView/types';

export type GameSummary = {
  /** Cards answered correctly */
  success: number;
  /** Cards answered */
  shown: number;
  /** `success / shown` in %, `null` if no card was answered */
  rate: number | null;
};

export function getGameSummary(answers: GameState['answers']): GameSummary {
  const shown = answers.size;
  const success = [...answers.values()].filter(Boolean).length;
  const rate = shown ? Math.round((success / shown) * 100) : null;
  return { success, shown, rate };
}
