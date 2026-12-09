import { MAX_DECK_ITEMS, type DeckFullDto } from '@repeater/shared';
import { useState } from 'react';
import {
  showErrorAlert,
  showSuccessAlert,
} from '../../components/Alert/showAlert';
import { DECK_ITEMS_LIMIT_MESSAGE } from '../../storage/LimitError';
import { getNextLocalItemId } from '../../utils/getNextLocalItemId';
import { pluralizeCards } from '../../utils/pluralizeCards';

/** Cards of `DeckForm` and their changes. Stored only when the form is saved */
export function useDeckCards(deck: DeckFullDto, isCreate: boolean) {
  const [items, setItems] = useState(deck.items);

  const keepHint = `Press ${isCreate ? 'Create' : 'Save locally'} to keep it`;

  /**
   * New card with a temporary negative id; publishing creates it on the server.
   * Ids of stored cards are not reused, even if deleted: playlists may still have them
   */
  const addCard = (question: string, answer: string) => {
    if (items.length >= MAX_DECK_ITEMS) {
      showErrorAlert({
        title: 'Card not added',
        content: DECK_ITEMS_LIMIT_MESSAGE,
      });
      return;
    }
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

  return { items, setItems, addCard, updateItem, deleteItems };
}
