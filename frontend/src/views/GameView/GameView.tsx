import { DeckItemContentString, type DeckItemDto } from '@repeater/shared';
import { useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { DeckPlayCard } from '../../components/DeckPlayCard/DeckPlayCard';
import { useDirectionInput } from '../../hooks/useDirectionInput';
import { readLocalDecks } from '../../storage/localDecksStorage';
import { findPlaylist } from '../../storage/playlistsStorage';
import { createGameState } from '../../utils/createGameState';
import { getSwipeProgress } from '../../utils/getSwipeCardStyle';
import { parseDeckItemContent } from '../../utils/parseDeckItemContent';
import { SwipeCard } from './SwipeCard';
import type { GameState } from './types';
import { useCardSwipe } from './useCardSwipe';
import './styles.scss';

/** Shown after the last item */
const EMPTY_CONTENT = new DeckItemContentString('');

const parse = (item: DeckItemDto | undefined, side: 'question' | 'answer') =>
  item ? parseDeckItemContent(item[side]) : EMPTY_CONTENT;

export function DeckPlay() {
  const ref = useRef<HTMLDivElement>(null);
  const { id } = useParams<'id'>();
  // Played in the saved order. "Shuffle and play" on the main page reorders it first.
  // `null`: playlist or deck not found, only the empty card is shown
  const [game, setGame] = useState<GameState | null>(() =>
    createGameState(findPlaylist(id), readLocalDecks()),
  );
  const [showAnswer, setShowAnswer] = useState(false);
  const { drag, setDrag, leaving, leave } = useCardSwipe();

  const ids = game?.playlist.items ?? [];
  /** `ids.length` is the empty card after the last one */
  const index = game?.current_idx ?? 0;
  const itemAt = (i: number) =>
    game?.deck.items.find((item) => item.id === ids.at(i));
  const item = itemAt(index);
  /** The empty card after the last one can't be swiped away */
  const canSwipe = item !== undefined;

  /** Right = answered correctly, left = incorrectly. Then the next card */
  const answer = (itemId: number, correct: boolean) => {
    setGame(
      (g) =>
        g && {
          ...g,
          current_idx: g.current_idx + 1,
          answers: new Map(g.answers).set(itemId, correct),
        },
    );
    setShowAnswer(false);
  };

  useDirectionInput(
    ref,
    (direction) => {
      if (leaving) return; // The card is still flying off
      // TODO: up = back to main page
      if (direction === 'down') setShowAnswer((show) => !show);
      if ((direction === 'left' || direction === 'right') && item) {
        leave(direction, () => answer(item.id, direction === 'right'));
      }
    },
    (offset) => setDrag(canSwipe && !leaving ? offset : null),
  );

  // The next card waits behind and grows to full size as the top one is pulled away
  const nextScale = 0.92 + 0.08 * Math.abs(getSwipeProgress(drag, leaving));

  return (
    <div className="GameView" ref={ref}>
      <div className="stack">
        {/* `key`: a new card starts unflipped, so its answer is never visible mid-flip */}
        <SwipeCard key={index} drag={drag} leaving={leaving}>
          <DeckPlayCard
            front={parse(item, 'question')}
            back={parse(item, 'answer')}
            showAnswer={showAnswer}
          />
        </SwipeCard>
        {canSwipe && (
          <div
            key={index + 1}
            className="next"
            style={{ transform: `scale(${nextScale})` }}
            aria-hidden
          >
            <DeckPlayCard
              front={parse(itemAt(index + 1), 'question')}
              back={EMPTY_CONTENT}
            />
          </div>
        )}
      </div>
    </div>
  );
}
