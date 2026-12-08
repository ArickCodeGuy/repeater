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
import { getDeletedItemIds } from '../utils/getDeletedItemIds';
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
    // Cards created on this device have negative ids: the server creates them
    const items = deck.items.map((item) => ({
      ...item,
      id: item.id < 0 ? NEW_DECK_ITEM_ID : item.id,
    }));
    // The server keeps cards missing from `items`: delete them explicitly
    const server = await deckController.getFull(id);
    const delete_items = getDeletedItemIds(server.items, deck.items);
    return deckController.update({
      id,
      name,
      description,
      items,
      delete_items,
    });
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

  /** Resolves with the published deck, or `null` if publishing failed */
  const publish = async (deck: DeckFullDto): Promise<DeckFullDto | null> => {
    setPublishing(true);
    saveLocalDeck(deck); // Keep unsaved edits even if publishing fails
    try {
      const published = await sendDeck(deck, userId);
      if (published.id !== deck.id) replaceLocalDeck(deck.id, published);
      else saveLocalDeck(published);
      // Item ids may have changed: new deck, or cards created on this device
      writePlaylists(remapPlaylistsToDeck(readPlaylists(), deck, published));
      showSuccessAlert({
        title: `"${published.name}" published (version ${published.version})`,
      });
      if (published.id !== deck.id) {
        navigate(replaceRouteParams('DECK', { id: published.id }));
      }
      return published;
    } catch (err) {
      showErrorAlert({
        title: 'Could not publish the deck',
        content: errorToMessage(err),
      });
      return null;
    } finally {
      setPublishing(false);
    }
  };

  return { publish, publishing };
}
