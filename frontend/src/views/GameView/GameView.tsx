import { DeckItemContentString, type DeckItemDto } from '@repeater/shared';
import { useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { DeckPlayCard } from '../../components/DeckPlayCard/DeckPlayCard';
import { useDirectionInput } from '../../hooks/useDirectionInput';
import { readLocalDecks } from '../../storage/localDecksStorage';
import { findPlaylist } from '../../storage/playlistsStorage';
import { getPlaylistItems } from '../../utils/getPlaylistItems';
import { getSwipeProgress } from '../../utils/getSwipeCardStyle';
import { parseDeckItemContent } from '../../utils/parseDeckItemContent';
import { SwipeCard } from './SwipeCard';
import { useCardSwipe } from './useCardSwipe';
import './styles.scss';

/** Shown after the last item */
const EMPTY_CONTENT = new DeckItemContentString('');

const parse = (item: DeckItemDto | undefined, side: 'question' | 'answer') =>
  item ? parseDeckItemContent(item[side]) : EMPTY_CONTENT;

export function DeckPlay() {
  const ref = useRef<HTMLDivElement>(null);
  const { id } = useParams<'id'>();
  // Played in the saved order. "Shuffle and play" on the main page reorders it first
  const [items] = useState(() => {
    const playlist = findPlaylist(id);
    return playlist ? getPlaylistItems(playlist, readLocalDecks()) : [];
  });
  /** Index in `items`. `items.length` is the empty card after the last one */
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const { drag, setDrag, leaving, leave } = useCardSwipe();
  /** The empty card after the last one can't be swiped away */
  const canSwipe = index < items.length;

  const goTo = (next: number) => {
    setIndex(Math.min(Math.max(next, 0), items.length));
    setShowAnswer(false);
  };

  useDirectionInput(
    ref,
    (direction) => {
      if (leaving) return; // The card is still flying off
      // TODO: mark correct / incorrect, up = back to main page
      if (direction === 'down') setShowAnswer((show) => !show);
      if ((direction === 'left' || direction === 'right') && canSwipe) {
        leave(direction, () => goTo(index + 1));
      }
    },
    (offset) => setDrag(canSwipe && !leaving ? offset : null),
  );

  const item = items.at(index);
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
              front={parse(items.at(index + 1), 'question')}
              back={EMPTY_CONTENT}
            />
          </div>
        )}
      </div>
    </div>
  );
}
