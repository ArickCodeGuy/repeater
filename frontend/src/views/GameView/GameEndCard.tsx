import { formatDuration } from '../../utils/formatDuration';
import { getGameSummary } from '../../utils/getGameSummary';
import './GameEndCard.scss';
import type { GameState } from './types';

type GameEndCardProps = {
  answers: GameState['answers'] | undefined;
  /** Session time, ms */
  elapsed: number;
};

/** Shown after the last card: the game's result. Swipe up goes to the main page */
export function GameEndCard({ answers, elapsed }: GameEndCardProps) {
  const { success, shown, rate } = getGameSummary(answers ?? new Map());

  return (
    <div className="GameEndCard">
      <h2>Game over</h2>
      <dl>
        <dt>Cards success</dt>
        <dd>{success}</dd>
        <dt>Cards shown</dt>
        <dd>{shown}</dd>
        <dt>Success rate</dt>
        <dd>{rate === null ? '—' : `${rate}%`}</dd>
        <dt>Session time</dt>
        <dd>{formatDuration(elapsed)}</dd>
      </dl>
      <p className="note">Swipe up to go to the main page</p>
    </div>
  );
}
