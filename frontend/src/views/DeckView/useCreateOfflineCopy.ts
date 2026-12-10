import { useNavigate } from 'react-router-dom';
import { showErrorAlert } from '../../components/Alert/showAlert';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { canAddLocalDeck } from '../../storage/localDecksStorage';
import { LOCAL_DECKS_LIMIT_MESSAGE } from '../../storage/LimitError';
import type { DeckDraft } from '../../types';
import { NEW_ID } from '../../utils/newId';
import type { DeckCreateRouteState } from './types';

/**
 * "Create offline copy" of an online deck: opens the local create page filled with the deck's
 * fields as shown (unsaved edits included). Nothing is stored until "Create" there
 */
export function useCreateOfflineCopy(): (deck: DeckDraft) => void {
  const navigate = useNavigate();

  return ({ name, description, items }) => {
    if (!canAddLocalDeck()) {
      showErrorAlert({
        title: 'Deck limit reached',
        content: LOCAL_DECKS_LIMIT_MESSAGE,
      });
      return;
    }
    const state: DeckCreateRouteState = {
      draft: {
        name,
        description,
        // Local cards have negative ids
        items: items.map(({ question, answer }, i) => ({
          id: -(i + 1),
          question,
          answer,
        })),
      },
    };
    navigate(replaceRouteParams('DECK', { id: NEW_ID }), { state });
  };
}
