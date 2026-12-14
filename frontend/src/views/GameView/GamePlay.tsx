import { useRef, useState } from 'react';
import { useBackButtonGuard } from '../../hooks/useBackButtonGuard';
import { useDirectionInput } from '../../hooks/useDirectionInput';
import type { ShuffleMode } from '../../utils/getGameUrl';
import { EndSessionPopup } from './EndSessionPopup';
import { GameCardStack } from './GameCardStack';
import { GameHelpPopup } from './GameHelpPopup';
import { GameHeader } from './GameHeader';
import './GameHeader.scss';
import { useCardSwipe } from './useCardSwipe';
import type { GameSource } from './types';
import { useGame } from './useGame';

type GamePlayProps = {
  source: GameSource;
  shuffleMode: ShuffleMode | null;
};

/** What asked to end the session: the browser's Back, or ✕ / swipe up */
type EndRequest = 'back' | 'button';

/**
 * Plays a playlist. Down (or Space) flips the card, right = correct, left = incorrect.
 * Up, the header's ✕ and the browser's Back ask to end the session without saving;
 * up on the end card goes back to the playlists. The header also moves between cards
 */
export function GamePlay({ source, shuffleMode }: GamePlayProps) {
  const ref = useRef<HTMLDivElement>(null);
  const game = useGame(source, shuffleMode);
  const { isEnd, elapsed } = game;
  const { drag, setDrag, leaving, leave } = useCardSwipe();
  const [endRequest, setEndRequest] = useState<EndRequest | null>(null);
  const isEndShown = endRequest !== null;
  const [isHelpShown, setHelpShown] = useState(false);
  // Until the end card, Back asks first instead of leaving the game
  const backGuard = useBackButtonGuard(!isEnd, () => {
    setHelpShown(false);
    setEndRequest('back');
  });
  /** Ends without saving: back where Back would go, or to the playlists */
  const endSession = () => {
    if (endRequest === 'back') backGuard.leave();
    // Replaces the entry that catches Back, so Back from the playlists isn't caught there
    else game.leave({ replace: true });
  };
  /** While the card flies off or a popup is open, input waits */
  const busy = leaving !== null || isEndShown || isHelpShown;

  useDirectionInput(
    ref,
    (direction) => {
      if (busy) return;
      if (direction === 'up') {
        if (isEnd) game.leave();
        else setEndRequest('button');
      }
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
        current={Math.min(game.index + 1, game.total)}
        total={game.total}
        onEndSession={() => setEndRequest('button')}
        onHelp={() => setHelpShown(true)}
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
      <GameHelpPopup isShown={isHelpShown} close={() => setHelpShown(false)} />
      <EndSessionPopup
        isShown={isEndShown}
        close={() => setEndRequest(null)}
        onConfirm={endSession}
      />
    </div>
  );
}
