import { DeckItemContentString, type DeckItemDto } from '@repeater/shared';
import { useRef } from 'react';
import { useParams } from 'react-router-dom';
import { DeckPlayCard } from '../../components/DeckPlayCard/DeckPlayCard';
import { useDirectionInput } from '../../hooks/useDirectionInput';
import { getSwipeProgress } from '../../utils/getSwipeCardStyle';
import { parseDeckItemContent } from '../../utils/parseDeckItemContent';
import { GameEndCard } from './GameEndCard';
import { SwipeCard } from './SwipeCard';
import { useCardSwipe } from './useCardSwipe';
import { useGame } from './useGame';
import './styles.scss';

const EMPTY_CONTENT = new DeckItemContentString('');

const parse = (item: DeckItemDto | undefined, side: 'question' | 'answer') =>
  item ? parseDeckItemContent(item[side]) : EMPTY_CONTENT;

/**
 * Plays a playlist. Down flips the card, right = correct, left = incorrect,
 * up = end the game (the main page if nothing is answered, or from the end card)
 */
export function DeckPlay() {
  const ref = useRef<HTMLDivElement>(null);
  const { id } = useParams<'id'>();
  const game = useGame(id);
  const { item, index, isEnd } = game;
  const { drag, setDrag, leaving, leave } = useCardSwipe();

  useDirectionInput(
    ref,
    (direction) => {
      if (leaving) return; // The card is still flying off
      if (direction === 'up') game.up();
      if (direction === 'down' && !isEnd) game.flip();
      if ((direction === 'left' || direction === 'right') && !isEnd) {
        leave(direction, () => game.answer(direction === 'right'));
      }
    },
    (offset) => setDrag(!isEnd && !leaving ? offset : null),
  );

  // The next card waits behind and grows to full size as the top one is pulled away
  const nextScale = 0.92 + 0.08 * Math.abs(getSwipeProgress(drag, leaving));

  return (
    <div className="GameView" ref={ref}>
      <div className="stack">
        {isEnd ? (
          <GameEndCard answers={game.game?.answers} />
        ) : (
          // `key`: a new card starts unflipped, so its answer is never visible mid-flip
          <SwipeCard key={index} drag={drag} leaving={leaving}>
            <DeckPlayCard
              front={parse(item, 'question')}
              back={parse(item, 'answer')}
              showAnswer={game.showAnswer}
            />
          </SwipeCard>
        )}
        {!isEnd && (
          <div
            key={index + 1}
            className="next"
            style={{ transform: `scale(${nextScale})` }}
            aria-hidden
          >
            <DeckPlayCard
              front={parse(game.itemAt(index + 1), 'question')}
              back={EMPTY_CONTENT}
            />
          </div>
        )}
      </div>
    </div>
  );
}
