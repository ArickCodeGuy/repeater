import { DeckItemContentString } from '@repeater/shared';
import { useRef, useState } from 'react';
import { DeckPlayCard } from '../../components/DeckPlayCard/DeckPlayCard';
import { useDirectionInput } from '../../hooks/useDirectionInput';
import './styles.scss';

export function DeckPlay() {
  const ref = useRef<HTMLDivElement>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  useDirectionInput(ref, (direction) => {
    // TODO: right = correct, left = incorrect, up = back to main page
    if (direction === 'down') setShowAnswer((show) => !show);
  });

  return (
    <div className="DeckPlay" ref={ref}>
      <DeckPlayCard
        front={new DeckItemContentString('front')}
        back={new DeckItemContentString('back')}
        showAnswer={showAnswer}
      />
    </div>
  );
}
