import type { DeckItemDto } from '@repeater/shared';
import { KButton, KModal, KTitle } from 'react-uikit';
import { useFocusWhenShown } from '../../hooks/useFocusWhenShown';
import { deckItemContentToText } from '../../utils/deckItemContentToText';
import { parseDeckItemContent } from '../../utils/parseDeckItemContent';
import './DeleteDeckItemPopup.scss';

type DeleteDeckItemPopupProps = {
  isShown: boolean;
  close: () => void;
  item: DeckItemDto | undefined;
  deckName: string | undefined;
  isOnline: boolean;
  busy: boolean;
  onConfirm: () => void;
};

/** Asks to confirm deleting a card from the deck itself, not only from this playlist */
export function DeleteDeckItemPopup({
  isShown,
  close,
  item,
  deckName,
  isOnline,
  busy,
  onConfirm,
}: DeleteDeckItemPopupProps) {
  // "Cancel" gets focus: Enter on open does not delete
  const actions = useFocusWhenShown<HTMLDivElement>(isShown);
  const question = item
    ? deckItemContentToText(parseDeckItemContent(item.question))
    : '';

  return (
    <KModal className="DeleteDeckItemPopup" isShown={isShown} close={close}>
      <KTitle>Delete card from the deck?</KTitle>
      <p>
        <b>{question}</b> will be deleted from the deck "{deckName}" and from
        every playlist of it
        {isOnline ? ', on the server, for everyone who uses the deck' : ''}.
        This can't be undone.
      </p>
      <div className="actions" ref={actions}>
        <KButton presetStyle="SECONDARY" onClick={close}>
          Cancel
        </KButton>
        <KButton iconLeft="trash" disabled={busy} onClick={onConfirm}>
          Delete card
        </KButton>
      </div>
    </KModal>
  );
}
