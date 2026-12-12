import type { DeckFullDto, DeckItemDto } from '@repeater/shared';
import { useState } from 'react';
import {
  errorToMessage,
  showErrorAlert,
  showSuccessAlert,
} from '../../components/Alert/showAlert';
import { useCurrentUserId } from '../../hooks/useCurrentUserId';
import { storeDeckChange, type DeckChange } from './storeDeckChange';

type Id = DeckItemDto['id'];
type DeckItemEditsOptions = {
  deck: DeckFullDto | undefined;
  setDeck: (deck: DeckFullDto) => void;
  isOnline: boolean;
  /** Takes deleted cards out of the playlist form */
  forgetItems: (ids: Id[]) => void;
};

/**
 * Updating and deleting cards of the playlist's deck, stored right away (not on playlist save):
 * in this browser for offline playlists, on the server for online ones.
 * `canEdit`: offline playlist, or online playlist of the signed in user's own deck
 */
export function useDeckItemEdits({
  deck,
  setDeck,
  isOnline,
  forgetItems,
}: DeckItemEditsOptions) {
  const userId = useCurrentUserId();
  const [busy, setBusy] = useState(false);
  const canEdit =
    deck !== undefined &&
    (!isOnline || (userId !== null && deck.user_id === userId));

  /** Stores the deck with its `items` changed by `edit`. Resolves with whether it was stored */
  const apply = async (
    edit: (items: DeckItemDto[]) => DeckItemDto[],
    change: DeckChange,
    done: string,
    fail: string,
  ): Promise<boolean> => {
    if (!deck) return false;
    setBusy(true);
    try {
      const stored = await storeDeckChange(deck, isOnline, edit, change);
      setDeck(stored);
      showSuccessAlert({ title: done });
      return true;
    } catch (err) {
      showErrorAlert({ title: fail, content: errorToMessage(err) });
      return false;
    } finally {
      setBusy(false);
    }
  };

  const updateItem = (id: Id, question: string, answer: string) => {
    const item = { id, question, answer };
    return apply(
      (items) => items.map((it) => (it.id === id ? item : it)),
      { items: [item] },
      'Card updated in the deck',
      'Could not update the card',
    );
  };

  /** Deletes the card from the deck, so from every playlist of it */
  const deleteItem = async (id: Id) => {
    const deleted = await apply(
      (items) => items.filter((it) => it.id !== id),
      { delete_items: [id] },
      'Card deleted from the deck',
      'Could not delete the card',
    );
    if (deleted) forgetItems([id]);
    return deleted;
  };

  return { canEdit, busy, updateItem, deleteItem };
}
