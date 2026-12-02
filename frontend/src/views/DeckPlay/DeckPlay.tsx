import { DeckItemContentString, shuffleByHardness } from '@repeater/shared';
import { useRef, useState } from 'react';
import { DeckPlayCard } from '../../components/DeckPlayCard/DeckPlayCard';
import { useDirectionInput } from '../../hooks/useDirectionInput';
import { userDeckMock } from '../../mocks/userDeck';
import { userLocalDecksMock } from '../../mocks/userLocalDecks';
import { getUserDeckItems } from '../../utils/getUserDeckItems';
import { parseDeckItemContent } from '../../utils/parseDeckItemContent';
import './styles.scss';

/** Shown after the last item */
const EMPTY_CONTENT = new DeckItemContentString('');

export function DeckPlay() {
  const ref = useRef<HTMLDivElement>(null);
  // TODO: read `UserDeck` / `UserLocalDecks` from localStorage instead of mocks.
  // Order is picked once per visit: hardest cards first, shuffled inside each hardness bucket.
  const [items] = useState(() => {
    const userDeck = structuredClone(userDeckMock);
    shuffleByHardness(userDeck);
    return getUserDeckItems(userDeck, userLocalDecksMock);
  });
  /** Index in `items`. `items.length` is the empty card after the last one */
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const goTo = (next: number) => {
    setIndex(Math.min(Math.max(next, 0), items.length));
    setShowAnswer(false);
  };

  useDirectionInput(ref, (direction) => {
    // TODO: mark correct / incorrect, up = back to main page
    if (direction === 'down') setShowAnswer((show) => !show);
    if (direction === 'left') goTo(index + 1);
    if (direction === 'right') goTo(index + 1);
  });

  const item = items.at(index);

  return (
    <div className="DeckPlay" ref={ref}>
      {/* `key`: a new card starts unflipped, so its answer is never visible mid-flip */}
      <DeckPlayCard
        key={index}
        front={item ? parseDeckItemContent(item.question) : EMPTY_CONTENT}
        back={item ? parseDeckItemContent(item.answer) : EMPTY_CONTENT}
        showAnswer={showAnswer}
      />
    </div>
  );
}
