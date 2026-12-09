import { KButton } from 'figmaclone-uikit';
import { formatDuration } from '../../utils/formatDuration';

type GameHeaderProps = {
  /** Session time, ms */
  elapsed: number;
  onEndSession: () => void;
  onPrevious: () => void;
  onNext: () => void;
  canEndSession: boolean;
  canPrevious: boolean;
  canNext: boolean;
};

/** Session actions on the left, session time on the right */
export function GameHeader(props: GameHeaderProps) {
  return (
    <header className="GameHeader">
      <div className="actions">
        <KButton
          presetStyle="SECONDARY-TRANSPARENT"
          iconLeft="xmark"
          title="End session without saving"
          disabled={!props.canEndSession}
          onClick={props.onEndSession}
        />
        <KButton
          presetStyle="SECONDARY-TRANSPARENT"
          iconLeft="chevron-left"
          title="Previous card (no answer recorded)"
          disabled={!props.canPrevious}
          onClick={props.onPrevious}
        />
        <KButton
          presetStyle="SECONDARY-TRANSPARENT"
          iconLeft="chevron-right"
          title="Next card (no answer recorded)"
          disabled={!props.canNext}
          onClick={props.onNext}
        />
      </div>
      <time className="session-time" aria-label="Session time">
        {formatDuration(props.elapsed)}
      </time>
    </header>
  );
}
