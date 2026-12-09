import type { DeckDto } from '@repeater/shared';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { deckController } from '../../api/deckController';
import { userController } from '../../api/userController';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { LimitError, PLAYLISTS_LIMIT_MESSAGE } from '../../storage/LimitError';
import { findLocalDeck, saveLocalDeck } from '../../storage/localDecksStorage';
import { canAddPlaylist } from '../../storage/playlistsStorage';
import { deckToFile } from '../../utils/deckToFile';
import { downloadJson as saveJson } from '../../utils/downloadJson';
import { getCreatePlaylistUrl } from '../../utils/getCreatePlaylistUrl';
import { toFileName } from '../../utils/toFileName';
import {
  errorToMessage,
  showErrorAlert,
  showSuccessAlert,
} from '../Alert/showAlert';

/** Card actions of `OnlineDeckList`. `busyId`: deck whose request is running */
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

  /** Stores the deck in this browser, unless it already is */
  const store = async (deck: DeckDto) => {
    if (!findLocalDeck(deck.id))
      saveLocalDeck(await deckController.getFull(deck.id));
  };

  /** Stores the deck in this browser, then opens it */
  const download = (deck: DeckDto) =>
    run(
      deck.id,
      async () => {
        await store(deck);
        showSuccessAlert({ title: `"${deck.name}" downloaded` });
        navigate(replaceRouteParams('DECK', { id: deck.id }));
      },
      'Could not download the deck',
    );

  /** Like on local decks; the deck is downloaded first if it isn't in this browser */
  const createPlaylist = (deck: DeckDto) =>
    run(
      deck.id,
      async () => {
        if (!canAddPlaylist()) throw new LimitError(PLAYLISTS_LIMIT_MESSAGE);
        await store(deck);
        navigate(getCreatePlaylistUrl(deck.id));
      },
      'Could not create a playlist',
    );

  /** The server's current version, in the format of "Create from file" */
  const downloadJson = (deck: DeckDto) =>
    run(
      deck.id,
      async () => {
        const full = await deckController.getFull(deck.id);
        saveJson(`${toFileName(full.name)}.json`, deckToFile(full));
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

  return { busyId, download, createPlaylist, downloadJson, remove };
}
