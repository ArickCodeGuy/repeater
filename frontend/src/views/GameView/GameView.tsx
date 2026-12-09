import { useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDirectionInput } from '../../hooks/useDirectionInput';
import { useSessionTimer } from '../../hooks/useSessionTimer';
import { ROUTER_ROUTES } from '../../router/constants';
import { EndSessionPopup } from './EndSessionPopup';
import { GameCardStack } from './GameCardStack';
import { GameHeader } from './GameHeader';
import './GameHeader.scss';
import { useCardSwipe } from './useCardSwipe';
import { useGame } from './useGame';
import './styles.scss';

/**
 * Plays a playlist. Down flips the card, right = correct, left = incorrect,
 * up = end the game (the main page if nothing is answered, or from the end card).
 * The header ends the session without saving, or moves between cards without answering
 */
export function DeckPlay() {
  const ref = useRef<HTMLDivElement>(null);
  const { id } = useParams<'id'>();
  const game = useGame(id);
  const { isEnd } = game;
  const { drag, setDrag, leaving, leave } = useCardSwipe();
  const navigate = useNavigate();
  const [isEndShown, setEndShown] = useState(false);
  /** Runs until the end card */
  const elapsed = useSessionTimer(!isEnd);
  /** While the card flies off or the popup is open, input waits */
  const busy = leaving !== null || isEndShown;

  useDirectionInput(
    ref,
    (direction) => {
      if (busy) return;
      if (direction === 'up') game.up();
      if (direction === 'down' && !isEnd) game.flip();
      if ((direction === 'left' || direction === 'right') && !isEnd) {
        leave(direction, () => game.answer(direction === 'right'));
      }
    },
    (offset) => setDrag(!isEnd && !busy ? offset : null),
  );

  return (
    <div className="GameView">
      <GameHeader
        elapsed={elapsed}
        onEndSession={() => setEndShown(true)}
        onPrevious={game.previous}
        onNext={game.next}
        canEndSession={!isEnd}
        canPrevious={game.canPrevious && !busy}
        canNext={game.canNext && !busy}
      />
      <div className="GameView-area" ref={ref}>
        <GameCardStack
          game={game}
          drag={drag}
          leaving={leaving}
          elapsed={elapsed}
        />
      </div>
      <EndSessionPopup
        isShown={isEndShown}
        close={() => setEndShown(false)}
        onConfirm={() => navigate(ROUTER_ROUTES.HOME)}
      />
    </div>
  );
}
