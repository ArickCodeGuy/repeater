import type { MouseEvent } from 'react';
import { KButton } from 'react-uikit';
import { formatDuration } from '../../utils/formatDuration';

type GameHeaderProps = {
  /** Session time, ms */
  elapsed: number;
  /** 1-based number of the card on screen; `total` on the end card */
  current: number;
  total: number;
  onEndSession: () => void;
  onHelp: () => void;
  onPrevious: () => void;
  onNext: () => void;
  canEndSession: boolean;
  canPrevious: boolean;
  canNext: boolean;
};

/**
 * After a mouse click the button would keep focus, and Space (flip the card)
 * would press it again instead
 */
const blurAfter =
  (action: () => void) => (e: MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.blur();
    action();
  };

/** Session actions on the left; card counter and session time on the right */
export function GameHeader(props: GameHeaderProps) {
  return (
    <header className="GameHeader">
      <div className="actions">
        <KButton
          presetStyle="SECONDARY-TRANSPARENT"
          iconLeft="xmark"
          title="End session without saving"
          disabled={!props.canEndSession}
          onClick={blurAfter(props.onEndSession)}
        />
        <KButton
          presetStyle="SECONDARY-TRANSPARENT"
          iconLeft="chevron-left"
          title="Previous card (no answer recorded)"
          disabled={!props.canPrevious}
          onClick={blurAfter(props.onPrevious)}
        />
        <KButton
          presetStyle="SECONDARY-TRANSPARENT"
          iconLeft="chevron-right"
          title="Next card (no answer recorded)"
          disabled={!props.canNext}
          onClick={blurAfter(props.onNext)}
        />
        <KButton
          presetStyle="SECONDARY-TRANSPARENT"
          iconLeft="circle-info"
          title="How to play"
          onClick={blurAfter(props.onHelp)}
        />
      </div>
      <div className="status">
        <span className="card-counter" aria-label="Card number">
          {props.current} / {props.total}
        </span>
        <time className="session-time" aria-label="Session time">
          {formatDuration(props.elapsed)}
        </time>
      </div>
    </header>
  );
}
