import { DeckItemContentString, type DeckItemDto } from '@repeater/shared';
import { DeckPlayCard } from '../../components/DeckPlayCard/DeckPlayCard';
import type { DragOffset } from '../../types';
import {
  getSwipeProgress,
  type SwipeSide,
} from '../../utils/getSwipeCardStyle';
import { parseDeckItemContent } from '../../utils/parseDeckItemContent';
import { copyCardText } from './copyCardText';
import { GameEndCard } from './GameEndCard';
import { SwipeCard } from './SwipeCard';
import type { useGame } from './useGame';

const EMPTY_CONTENT = new DeckItemContentString('');

const parse = (item: DeckItemDto | undefined, side: 'question' | 'answer') =>
  item ? parseDeckItemContent(item[side]) : EMPTY_CONTENT;

type GameCardStackProps = {
  game: ReturnType<typeof useGame>;
  drag: DragOffset | null;
  leaving: SwipeSide | null;
  /** Session time, ms. Shown on the end card */
  elapsed: number;
};

/** The current card over the next one, or the end card after the last */
export function GameCardStack({
  game,
  drag,
  leaving,
  elapsed,
}: GameCardStackProps) {
  const { item, index, isEnd } = game;
  // The next card waits behind and grows to full size as the top one is pulled away
  const nextScale = 0.92 + 0.08 * Math.abs(getSwipeProgress(drag, leaving));

  return (
    <div className="stack">
      {isEnd ? (
        <GameEndCard
          answers={game.game.answers}
          elapsed={elapsed}
          statsStatus={game.statsStatus}
        />
      ) : (
        // `key`: a new card starts unflipped, so its answer is never visible mid-flip
        <SwipeCard
          key={index}
          drag={drag}
          leaving={leaving}
          // Copies the side on screen
          onDoubleTap={() =>
            void copyCardText(
              parse(item, game.showAnswer ? 'answer' : 'question'),
            )
          }
        >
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
  );
}
