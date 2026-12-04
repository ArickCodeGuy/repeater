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
import { getNextLocalItemId } from '../../utils/getNextLocalItemId';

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

  /** New card with a temporary negative id; publishing creates it on the server */
  const addCard = (question: string, answer: string) => {
    setItems([...items, { id: getNextLocalItemId(items), question, answer }]);
    showSuccessAlert({ title: 'Card added', content: 'Press Save to keep it' });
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
      saveLocalDeck(edited());
    }
    showSuccessAlert({ title: 'Deck saved' });
  };

  return {
    name,
    setName,
    description,
    setDescription,
    items,
    addCard,
    publishEdited,
    publishing,
    save,
  };
}
