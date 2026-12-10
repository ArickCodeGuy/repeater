import { formatDuration } from '../../utils/formatDuration';
import { getGameSummary } from '../../utils/getGameSummary';
import './GameEndCard.scss';
import type { GameState, StatsSaveStatus } from './types';

/** Online playlists: where the stats are */
const STATUS_TEXT: Record<StatsSaveStatus, string> = {
  saving: 'Saving stats online…',
  saved: 'Stats saved online',
  failed: 'Stats were not saved online',
};

type GameEndCardProps = {
  answers: GameState['answers'] | undefined;
  /** Session time, ms */
  elapsed: number;
  /** Saving the stats of an online playlist; `null` for local playlists */
  statsStatus?: StatsSaveStatus | null;
};

/** Shown after the last card: the game's result. Swipe up goes back to the playlists */
export function GameEndCard({
  answers,
  elapsed,
  statsStatus = null,
}: GameEndCardProps) {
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
      {statsStatus && (
        <p className={`status status-${statsStatus}`}>
          {STATUS_TEXT[statsStatus]}
        </p>
      )}
      <p className="note">Swipe up to go back to your playlists</p>
    </div>
  );
}
