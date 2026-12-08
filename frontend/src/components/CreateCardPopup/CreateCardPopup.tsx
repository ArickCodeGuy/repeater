import { DeckItemContentString, type DeckItemContent } from '@repeater/shared';
import { KButton, KModal, KTitle } from 'figmaclone-uikit';
import { useState, type FormEvent } from 'react';
import { isDeckItemContentEmpty } from '../../utils/isDeckItemContentEmpty';
import { parseDeckItemContent } from '../../utils/parseDeckItemContent';
import { DeckItemContentEdit } from '../DeckItemContentEdit/DeckItemContentEdit';
import './styles.scss';
import type { CreateCardPopupProps } from './types';

const EMPTY = new DeckItemContentString('');

/**
 * Question and answer editors for a new card, or for `card` if given.
 * Submit is enabled when both sides are filled. Editors start from `card`
 * when mounted: change the `key` to open another card
 */
export function CreateCardPopup({
  isShown,
  close,
  card,
  onSubmit,
}: CreateCardPopupProps) {
  const initial = (side: 'question' | 'answer') =>
    card ? parseDeckItemContent(card[side]) : EMPTY;
  const [question, setQuestion] = useState(() => initial('question'));
  const [answer, setAnswer] = useState<DeckItemContent>(() =>
    initial('answer'),
  );
  const canCreate =
    !isDeckItemContentEmpty(question) && !isDeckItemContentEmpty(answer);

  const closeAndReset = () => {
    close();
    setQuestion(initial('question'));
    setAnswer(initial('answer'));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault(); // Enter in a field submits; no page reload
    if (!canCreate) return;
    onSubmit(question.toString(), answer.toString());
    closeAndReset();
  };

  return (
    <KModal className="CreateCardPopup" isShown={isShown} close={closeAndReset}>
      <form onSubmit={submit}>
        <KTitle>{card ? 'Edit card' : 'New card'}</KTitle>
        <DeckItemContentEdit
          label="Question"
          value={question}
          onUpdate={setQuestion}
        />
        <DeckItemContentEdit
          label="Answer"
          value={answer}
          onUpdate={setAnswer}
        />
        <div className="actions">
          <KButton
            presetStyle="SECONDARY"
            type="button"
            onClick={closeAndReset}
          >
            Cancel
          </KButton>
          <KButton
            iconLeft={card ? 'floppy-disk' : 'plus'}
            type="submit"
            disabled={!canCreate}
          >
            {card ? 'Update card' : 'Add card'}
          </KButton>
        </div>
      </form>
    </KModal>
  );
}
