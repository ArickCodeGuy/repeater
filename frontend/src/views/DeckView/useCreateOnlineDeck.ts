import { NEW_DECK_ITEM_ID, type DeckItemDto } from '@repeater/shared';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { deckController } from '../../api/deckController';
import {
  errorToMessage,
  showErrorAlert,
  showSuccessAlert,
} from '../../components/Alert/showAlert';
import { ROUTER_ROUTES } from '../../router/constants';

/** "Create online" of the create page: the deck goes to the server, not to this browser */
export function useCreateOnlineDeck() {
  const navigate = useNavigate();
  const [creating, setCreating] = useState(false);

  /** Creates the deck on the server (private, saved to the user's online decks), then the main page */
  const createOnline = async (
    name: string,
    description: string,
    items: DeckItemDto[],
  ) => {
    setCreating(true);
    try {
      await deckController.create({
        name: name.trim(),
        description,
        items: items.map(({ question, answer }) => ({
          id: NEW_DECK_ITEM_ID,
          question,
          answer,
        })),
      });
      showSuccessAlert({
        title: 'Deck created online',
        content: 'It is private: only you can see it',
      });
      navigate(ROUTER_ROUTES.HOME);
    } catch (err) {
      showErrorAlert({
        title: 'Could not create the deck online',
        content: errorToMessage(err),
      });
    } finally {
      setCreating(false);
    }
  };

  return { createOnline, creating };
}
