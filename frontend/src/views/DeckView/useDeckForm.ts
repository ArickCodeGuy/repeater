import type { DeckFullDto } from '@repeater/shared';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  errorToMessage,
  showErrorAlert,
  showSuccessAlert,
} from '../../components/Alert/showAlert';
import { usePublishDeck } from '../../hooks/usePublishDeck';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import {
  addLocalDeck,
  findLocalDeck,
  saveLocalDeck,
} from '../../storage/localDecksStorage';
import { readPlaylists, writePlaylists } from '../../storage/playlistsStorage';
import { dropMissingPlaylistItems } from '../../utils/dropMissingPlaylistItems';
import { useDeckCards } from './useDeckCards';

/**
 * State and actions of `DeckForm`. Changes are stored only on `save`.
 * `saveLabel`: text of the button that stores them, for hints
 */
export function useDeckForm(
  deck: DeckFullDto,
  isCreate: boolean,
  saveLabel: string,
) {
  const navigate = useNavigate();
  const { publish, publishing } = usePublishDeck();
  const [name, setName] = useState(deck.name);
  const [description, setDescription] = useState(deck.description);
  /** Cards. Saved together with name and description */
  const { items, setItems, addCard, updateItem, deleteItems } = useDeckCards(
    deck,
    saveLabel,
  );

  /** Stored deck with the form's values. Read again: it may have changed since the page opened */
  const edited = (): DeckFullDto => ({
    ...(findLocalDeck(deck.id) ?? deck),
    name,
    description,
    items,
  });

  /**
   * Publishes the edited deck. The user's own deck keeps its id but its new cards
   * get server ids: take them, or publishing again would create the cards twice
   */
  const publishEdited = async () => {
    const published = await publish(edited());
    if (published?.id === deck.id) setItems(published.items);
  };

  const save = () => {
    try {
      if (isCreate) {
        const created = addLocalDeck(name.trim(), description, items);
        navigate(replaceRouteParams('DECK', { id: created.id }));
      } else {
        const saved = edited();
        saveLocalDeck(saved);
        // Playlists of this deck forget the deleted cards
        writePlaylists(dropMissingPlaylistItems(readPlaylists(), saved));
      }
    } catch (err) {
      showErrorAlert({
        title: isCreate
          ? 'Could not create the deck'
          : 'Could not save the deck',
        content: errorToMessage(err),
      });
      return;
    }
    showSuccessAlert({ title: isCreate ? 'Deck created' : 'Deck saved' });
  };

  return {
    name,
    setName,
    description,
    setDescription,
    items,
    addCard,
    updateItem,
    deleteItems,
    publishEdited,
    publishing,
    save,
  };
}
