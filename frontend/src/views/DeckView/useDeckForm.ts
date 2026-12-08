import type { DeckFullDto } from '@repeater/shared';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { showSuccessAlert } from '../../components/Alert/showAlert';
import { usePublishDeck } from '../../hooks/usePublishDeck';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import {
  addLocalDeck,
  findLocalDeck,
  saveLocalDeck,
} from '../../storage/localDecksStorage';
import { readPlaylists, writePlaylists } from '../../storage/playlistsStorage';
import { dropMissingPlaylistItems } from '../../utils/dropMissingPlaylistItems';
import { getNextLocalItemId } from '../../utils/getNextLocalItemId';
import { pluralizeCards } from '../../utils/pluralizeCards';

/** State and actions of `DeckForm`. Changes are stored only on `save` */
export function useDeckForm(deck: DeckFullDto, isCreate: boolean) {
  const navigate = useNavigate();
  const { publish, publishing } = usePublishDeck();
  const [name, setName] = useState(deck.name);
  const [description, setDescription] = useState(deck.description);
  /** Cards. Saved together with name and description */
  const [items, setItems] = useState(deck.items);

  /** Stored deck with the form's values. Read again: it may have changed since the page opened */
  const edited = (): DeckFullDto => ({
    ...(findLocalDeck(deck.id) ?? deck),
    name,
    description,
    items,
  });

  const keepHint = `Press ${isCreate ? 'Create' : 'Save locally'} to keep it`;

  /**
   * New card with a temporary negative id; publishing creates it on the server.
   * Ids of stored cards are not reused, even if deleted: playlists may still have them
   */
  const addCard = (question: string, answer: string) => {
    const id = getNextLocalItemId([...deck.items, ...items]);
    setItems([...items, { id, question, answer }]);
    showSuccessAlert({ title: 'Card added', content: keepHint });
  };

  /** Changes both sides of card `id`; publishing updates it on the server */
  const updateItem = (id: number, question: string, answer: string) => {
    setItems(
      items.map((it) => (it.id === id ? { ...it, question, answer } : it)),
    );
    showSuccessAlert({ title: 'Card updated', content: keepHint });
  };

  /** Removes cards from the deck; publishing deletes them on the server */
  const deleteItems = (ids: number[]) => {
    setItems(items.filter((item) => !ids.includes(item.id)));
    showSuccessAlert({
      title: `Deleted ${pluralizeCards(ids.length)}`,
      content: keepHint,
    });
  };

  /**
   * Publishes the edited deck. The user's own deck keeps its id but its new cards
   * get server ids: take them, or publishing again would create the cards twice
   */
  const publishEdited = async () => {
    const published = await publish(edited());
    if (published?.id === deck.id) setItems(published.items);
  };

  const save = () => {
    if (isCreate) {
      const created = addLocalDeck(name.trim(), description, items);
      navigate(replaceRouteParams('DECK', { id: created.id }));
    } else {
      const saved = edited();
      saveLocalDeck(saved);
      // Playlists of this deck forget the deleted cards
      writePlaylists(dropMissingPlaylistItems(readPlaylists(), saved));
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
