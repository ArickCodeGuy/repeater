import type { DeckDto } from '@repeater/shared';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { deckController } from '../../api/deckController';
import { userController } from '../../api/userController';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { saveLocalDeck } from '../../storage/localDecksStorage';
import {
  errorToMessage,
  showErrorAlert,
  showSuccessAlert,
} from '../Alert/showAlert';

/** "Download" and "Remove" of `OnlineDeckList`. `busyId`: deck whose request is running */
export function useOnlineDeckActions(onChanged: () => void) {
  const navigate = useNavigate();
  const [busyId, setBusyId] = useState<number | null>(null);

  const run = async (
    id: number,
    action: () => Promise<void>,
    failTitle: string,
  ) => {
    setBusyId(id);
    try {
      await action();
    } catch (err) {
      showErrorAlert({ title: failTitle, content: errorToMessage(err) });
    } finally {
      setBusyId(null);
    }
  };

  /** Stores the deck in this browser, then opens it */
  const download = (deck: DeckDto) =>
    run(
      deck.id,
      async () => {
        saveLocalDeck(await deckController.getFull(deck.id));
        showSuccessAlert({ title: `"${deck.name}" downloaded` });
        navigate(replaceRouteParams('DECK', { id: deck.id }));
      },
      'Could not download the deck',
    );

  /** Removes the deck from the account; the deck itself stays */
  const remove = (deck: DeckDto) =>
    run(
      deck.id,
      async () => {
        await userController.removeDeck(deck.id);
        showSuccessAlert({
          title: `"${deck.name}" removed from your online decks`,
        });
        onChanged();
      },
      'Could not remove the deck',
    );

  return { busyId, download, remove };
}
