import type { DeckFullDto, DeckItem, PlaylistFullDto } from '@repeater/shared';
import { useState } from 'react';
import {
  showSuccessAlert,
  showWarningAlert,
} from '../../components/Alert/showAlert';
import { filterNewItemIds } from '../../utils/filterNewItemIds';
import { getAddableItemIds } from '../../utils/getAddableItemIds';
import { pluralizeCards } from '../../utils/pluralizeCards';

type Id = DeckItem['id'];

/**
 * Added and deleted cards of the playlist being edited, with the actions on them.
 * Only form state: stored by `usePlaylistForm().save`. Stats are kept for removed cards
 */
export function usePlaylistItems(
  playlist: PlaylistFullDto,
  deck: DeckFullDto | undefined,
) {
  const [items, setItems] = useState(playlist.items);
  const [deletedItems, setDeletedItems] = useState(playlist.deleted_items);
  const without = (ids: Id[], removed: Id[]) =>
    ids.filter((id) => !removed.includes(id));

  /** Adds every deck card that isn't added or deleted yet */
  const addAll = () => {
    const toAdd = getAddableItemIds(deck, items, deletedItems);
    if (!toAdd.length) {
      showWarningAlert({ title: 'All cards of the deck are already added' });
      return;
    }
    setItems([...items, ...toAdd]);
  };

  const removeAll = () => setItems([]);

  /**
   * Adds the cards `ids` picked in the "Add from table" popup.
   * Already added and deleted cards are skipped; shows how many were added
   */
  const addFromTable = (ids: Id[]) => {
    const toAdd = filterNewItemIds(ids, items, deletedItems);
    const skipped = ids.length - toAdd.length;
    const skippedText = `${pluralizeCards(skipped)} already added or deleted`;

    if (!toAdd.length) {
      showWarningAlert({ title: 'No new cards added', content: skippedText });
      return;
    }
    setItems([...items, ...toAdd]);
    showSuccessAlert({
      title: `Added ${pluralizeCards(toAdd.length)}`,
      content: skipped ? `${skippedText}, skipped` : undefined,
    });
  };

  /** Out of the playlist; they can be added again */
  const removeItems = (ids: Id[]) => setItems(without(items, ids));

  /** Out of the playlist and into "Deleted cards", so they can't be added */
  const moveToDeleted = (ids: Id[]) => {
    setItems(without(items, ids));
    setDeletedItems([...without(deletedItems, ids), ...ids]);
  };

  /** Out of "Deleted cards"; it can be added again */
  const removeDeleted = (id: Id) =>
    setDeletedItems(without(deletedItems, [id]));

  const removeAllDeleted = () => setDeletedItems([]);

  /** Out of "Deleted cards" and back into the playlist */
  const moveToAdded = (ids: Id[]) => {
    setDeletedItems(without(deletedItems, ids));
    setItems([...without(items, ids), ...ids]);
  };

  /** Out of both lists: the cards were deleted from the deck */
  const forgetItems = (ids: Id[]) => {
    setItems((prev) => without(prev, ids));
    setDeletedItems((prev) => without(prev, ids));
  };

  return {
    items,
    deletedItems,
    addAll,
    removeAll,
    addFromTable,
    removeItems,
    moveToDeleted,
    removeDeleted,
    removeAllDeleted,
    moveToAdded,
    forgetItems,
  };
}
