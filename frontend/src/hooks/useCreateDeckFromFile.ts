import { useNavigate } from 'react-router-dom';
import { showErrorAlert } from '../components/Alert/showAlert';
import { canAddLocalDeck } from '../storage/localDecksStorage';
import { LOCAL_DECKS_LIMIT_MESSAGE } from '../storage/LimitError';
import { replaceRouteParams } from '../router/replaceRouteParams';
import type { DeckCreateRouteState } from '../views/DeckView/types';
import { NEW_ID } from '../utils/newId';
import { parseDeckFile } from '../utils/parseDeckFile';
import { pickFile } from '../utils/pickFile';

/** Larger files are refused before reading */
const MAX_FILE_BYTES = 10 * 1024 * 1024;

/**
 * "Create from file": asks for a deck JSON file and opens the create page filled from it.
 * Shows an error alert if the file can't be read.
 * `online`: the create page creates the deck on the server (no local deck limit then)
 */
export function useCreateDeckFromFile({
  online = false,
} = {}): () => Promise<void> {
  const navigate = useNavigate();

  return async () => {
    if (!online && !canAddLocalDeck()) {
      showErrorAlert({
        title: 'Deck limit reached',
        content: LOCAL_DECKS_LIMIT_MESSAGE,
      });
      return;
    }
    const file = await pickFile('.json,application/json');
    if (!file) return;
    try {
      if (file.size > MAX_FILE_BYTES)
        throw new Error('The file is larger than 10 MB');
      const state: DeckCreateRouteState = {
        draft: parseDeckFile(await file.text()),
        online,
      };
      navigate(replaceRouteParams('DECK', { id: NEW_ID }), { state });
    } catch (err) {
      showErrorAlert({
        title: `Could not create a deck from "${file.name}"`,
        content: err instanceof Error ? err.message : String(err),
      });
    }
  };
}
