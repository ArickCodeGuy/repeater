import './styles.scss';
import { DeckItemContentView } from '../DeckItemContentView/DeckItemContentView';
import type { DeckPlayCardProps } from './types';

/**
 * Play card.
 *
 * Has two sides. `front` is displayed by default.
 * `showAnswer` flips the card 180 degrees around its horizontal axis to show `back`.
 */
export function DeckPlayCard({ front, back, showAnswer }: DeckPlayCardProps) {
  return (
    <div className={`DeckPlayCard${showAnswer ? ' showAnswer' : ''}`}>
      <div className="inner">
        <div className="side front" aria-hidden={showAnswer}>
          <DeckItemContentView content={front} />
        </div>
        <div className="side back" aria-hidden={!showAnswer}>
          <DeckItemContentView content={back} />
        </div>
      </div>
    </div>
  );
}
