import { NEW_DECK_ITEM_ID, type DeckFullDto } from '@repeater/shared';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { deckController } from '../api/deckController';
import {
  errorToMessage,
  showErrorAlert,
  showSuccessAlert,
} from '../components/Alert/showAlert';
import { replaceRouteParams } from '../router/replaceRouteParams';
import { replaceLocalDeck, saveLocalDeck } from '../storage/localDecksStorage';
import { readPlaylists, writePlaylists } from '../storage/playlistsStorage';
import { isOwnDeck } from '../utils/isOwnDeck';
import { remapPlaylistsToDeck } from '../utils/remapPlaylistsToDeck';
import { useCurrentUserId } from './useCurrentUserId';

/**
 * Sends `deck` to the server. The user's own published deck is updated;
 * any other deck (local, or someone else's) is published as a new deck of the user
 */
async function sendDeck(
  deck: DeckFullDto,
  userId: number | null,
): Promise<DeckFullDto> {
  const { id, name, description } = deck;
  if (isOwnDeck(deck, userId)) {
    return deckController.update({ id, name, description });
  }

  const items = deck.items.map(({ question, answer }) => ({
    id: NEW_DECK_ITEM_ID,
    question,
    answer,
  }));
  return deckController.create({ name, description, items });
}

/**
 * Publishes a stored deck. A newly created deck replaces the local copy under its server id;
 * playlists made from it are moved to that id, then the page navigates to the new deck.
 */
export function usePublishDeck() {
  const navigate = useNavigate();
  const userId = useCurrentUserId();
  const [publishing, setPublishing] = useState(false);

  const publish = async (deck: DeckFullDto) => {
    setPublishing(true);
    saveLocalDeck(deck); // Keep unsaved edits even if publishing fails
    try {
      const published = await sendDeck(deck, userId);
      if (published.id !== deck.id) {
        replaceLocalDeck(deck.id, published);
        writePlaylists(remapPlaylistsToDeck(readPlaylists(), deck, published));
      } else {
        saveLocalDeck(published);
      }
      showSuccessAlert({
        title: `"${published.name}" published (version ${published.version})`,
      });
      if (published.id !== deck.id) {
        navigate(replaceRouteParams('DECK', { id: published.id }));
      }
    } catch (err) {
      showErrorAlert({
        title: 'Could not publish the deck',
        content: errorToMessage(err),
      });
    } finally {
      setPublishing(false);
    }
  };

  return { publish, publishing };
}
