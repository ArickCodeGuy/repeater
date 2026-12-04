import { DeckItemContentString, type DeckItemContent } from '@repeater/shared';
import { KButton, KModal, KTitle } from 'figmaclone-uikit';
import { useState, type FormEvent } from 'react';
import { isDeckItemContentEmpty } from '../../utils/isDeckItemContentEmpty';
import { DeckItemContentEdit } from '../DeckItemContentEdit/DeckItemContentEdit';
import './styles.scss';
import type { CreateCardPopupProps } from './types';

const EMPTY = new DeckItemContentString('');

/** Question and answer editors. "Add card" is enabled when both sides are filled */
export function CreateCardPopup({
  isShown,
  close,
  onCreate,
}: CreateCardPopupProps) {
  const [question, setQuestion] = useState<DeckItemContent>(EMPTY);
  const [answer, setAnswer] = useState<DeckItemContent>(EMPTY);
  const canCreate =
    !isDeckItemContentEmpty(question) && !isDeckItemContentEmpty(answer);

  const closeAndReset = () => {
    close();
    setQuestion(EMPTY);
    setAnswer(EMPTY);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault(); // Enter in a field submits; no page reload
    if (!canCreate) return;
    onCreate(question.toString(), answer.toString());
    closeAndReset();
  };

  return (
    <KModal className="CreateCardPopup" isShown={isShown} close={closeAndReset}>
      <form onSubmit={submit}>
        <KTitle>New card</KTitle>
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
          <KButton iconLeft="plus" type="submit" disabled={!canCreate}>
            Add card
          </KButton>
        </div>
      </form>
    </KModal>
  );
}
