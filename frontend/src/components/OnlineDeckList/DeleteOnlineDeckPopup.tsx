import type { DeckDto } from '@repeater/shared';
import { KButton, KModal, KTitle } from 'figmaclone-uikit';
import { useState } from 'react';
import { deckController } from '../../api/deckController';
import { findLocalDeck } from '../../storage/localDecksStorage';
import { detachLocalDeck } from '../../utils/detachLocalDeck';
import {
  errorToMessage,
  showErrorAlert,
  showSuccessAlert,
} from '../Alert/showAlert';
import './DeleteOnlineDeckPopup.scss';

type DeleteOnlineDeckPopupProps = {
  /** Own deck to delete; `null` hides the popup */
  deck: DeckDto | null;
  close: () => void;
  /** Called after the deck is deleted */
  onDeleted: () => void;
};

/** Confirms deleting an own deck from the server. A copy in this browser becomes a local deck */
export function DeleteOnlineDeckPopup({
  deck,
  close,
  onDeleted,
}: DeleteOnlineDeckPopupProps) {
  const [deleting, setDeleting] = useState(false);
  const hasLocalCopy = deck !== null && findLocalDeck(deck.id) !== undefined;

  const confirm = async () => {
    if (!deck) return;
    setDeleting(true);
    try {
      await deckController.remove(deck.id);
      detachLocalDeck(deck.id);
      showSuccessAlert({
        title: `Deck "${deck.name}" deleted from the server`,
      });
      close();
      onDeleted();
    } catch (err) {
      showErrorAlert({
        title: 'Could not delete the deck',
        content: errorToMessage(err),
      });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <KModal
      className="DeleteOnlineDeckPopup"
      isShown={deck !== null}
      close={close}
    >
      <KTitle>Delete deck from the server?</KTitle>
      <p>
        "{deck?.name}" will be deleted for everyone: other users can't download
        it any more and it leaves their online decks. This can't be undone.
      </p>
      {hasLocalCopy && <p>The copy in this browser stays, as a local deck.</p>}
      <div className="actions">
        <KButton presetStyle="SECONDARY" onClick={close}>
          Cancel
        </KButton>
        <KButton
          iconLeft="trash"
          disabled={deleting}
          onClick={() => void confirm()}
        >
          Delete
        </KButton>
      </div>
    </KModal>
  );
}
