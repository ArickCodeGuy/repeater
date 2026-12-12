import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDirectionInput } from '../../hooks/useDirectionInput';
import { getSectionRoute } from '../../utils/getSectionRoute';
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

/**
 * Plays a playlist. Down (or Space) flips the card, right = correct, left = incorrect,
 * up = end the game (back to the playlists if nothing is answered, or from the end card).
 * The header ends the session without saving, or moves between cards without answering
 */
export function GamePlay({ source, shuffleMode }: GamePlayProps) {
  const ref = useRef<HTMLDivElement>(null);
  const game = useGame(source, shuffleMode);
  const { isEnd, elapsed } = game;
  const { drag, setDrag, leaving, leave } = useCardSwipe();
  const navigate = useNavigate();
  const [isEndShown, setEndShown] = useState(false);
  const [isHelpShown, setHelpShown] = useState(false);
  /** While the card flies off or a popup is open, input waits */
  const busy = leaving !== null || isEndShown || isHelpShown;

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
        current={Math.min(game.index + 1, game.total)}
        total={game.total}
        onEndSession={() => setEndShown(true)}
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
        close={() => setEndShown(false)}
        onConfirm={() => navigate(getSectionRoute(source.online))}
      />
    </div>
  );
}
