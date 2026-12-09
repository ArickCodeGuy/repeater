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
import {
  findLocalDeck,
  replaceLocalDeck,
  saveLocalDeck,
} from '../storage/localDecksStorage';
import { readPlaylists, writePlaylists } from '../storage/playlistsStorage';
import { getDeletedItemIds } from '../utils/getDeletedItemIds';
import { remapPlaylistsToDeck } from '../utils/remapPlaylistsToDeck';

/** Playlists of `oldDeck` follow it to `newDeck`: new id, or server ids of new cards */
function movePlaylists(oldDeck: DeckFullDto, newDeck: DeckFullDto) {
  writePlaylists(remapPlaylistsToDeck(readPlaylists(), oldDeck, newDeck));
}

/**
 * Sends decks to the server: `upload` creates a private online deck from a local one,
 * `saveOnline` updates the user's own online deck
 */
export function useUploadDeck() {
  const navigate = useNavigate();
  const [sending, setSending] = useState(false);

  const send = async <T>(
    failTitle: string,
    action: () => Promise<T>,
  ): Promise<T | null> => {
    setSending(true);
    try {
      return await action();
    } catch (err) {
      showErrorAlert({ title: failTitle, content: errorToMessage(err) });
      return null;
    } finally {
      setSending(false);
    }
  };

  /**
   * Creates the deck on the server. The local deck is replaced by the online one under its
   * server id, its playlists move along, and the page opens the online deck
   */
  const upload = (deck: DeckFullDto) =>
    send('Could not upload the deck', async () => {
      saveLocalDeck(deck); // Keep unsaved edits even if uploading fails
      const created = await deckController.create({
        name: deck.name.trim(),
        description: deck.description,
        items: deck.items.map(({ question, answer }) => ({
          id: NEW_DECK_ITEM_ID,
          question,
          answer,
        })),
      });
      replaceLocalDeck(deck.id, created);
      movePlaylists(deck, created);
      showSuccessAlert({
        title: `"${created.name}" uploaded`,
        content: 'It is private: press Publish to share it',
      });
      navigate(replaceRouteParams('DECK', { id: created.id }));
      return created;
    });

  /**
   * Updates the user's own online deck, and its copy in this browser if there is one.
   * Resolves with the saved deck (new cards get server ids), or `null` on failure
   */
  const saveOnline = (deck: DeckFullDto) =>
    send('Could not save the deck', async () => {
      // The server keeps cards missing from `items`: delete them explicitly
      const server = await deckController.getFull(deck.id);
      const saved = await deckController.update({
        id: deck.id,
        name: deck.name.trim(),
        description: deck.description,
        // Cards created on this page have negative ids: the server creates them
        items: deck.items.map((item) => ({
          ...item,
          id: item.id < 0 ? NEW_DECK_ITEM_ID : item.id,
        })),
        delete_items: getDeletedItemIds(server.items, deck.items),
      });
      if (findLocalDeck(deck.id)) saveLocalDeck(saved);
      movePlaylists(deck, saved);
      showSuccessAlert({ title: 'Deck saved' });
      return saved;
    });

  return { upload, saveOnline, sending };
}
