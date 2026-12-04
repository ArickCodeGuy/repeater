import { KModal, KTitle } from 'figmaclone-uikit';
import { useState } from 'react';
import { DeckItemsTable } from '../DeckItemsTable/DeckItemsTable';
import './styles.scss';
import type { AddFromDeckPopupProps } from './types';

/**
 * Deck cards in a selectable table. Double click adds one card,
 * "Add all selected" adds the checked ones. Both close the popup.
 */
export function AddFromDeckPopup({
  isShown,
  close,
  deck,
  items,
  deletedItems,
  onAdd,
}: AddFromDeckPopupProps) {
  // Remounts the table after closing, so the next opening starts unselected
  const [tableKey, setTableKey] = useState(0);
  const closeAndReset = () => {
    close();
    setTableKey((key) => key + 1);
  };
  const add = (ids: number[]) => {
    onAdd(ids);
    closeAndReset();
  };

  const added = new Set(items);
  const deleted = new Set(deletedItems);
  const statuses = new Map(
    (deck?.items ?? []).map((item) => [
      item.id,
      added.has(item.id) ? 'Added' : deleted.has(item.id) ? 'Deleted' : null,
    ]),
  );

  return (
    <KModal
      className="AddFromDeckPopup"
      isShown={isShown}
      close={closeAndReset}
    >
      <KTitle>Add cards from "{deck?.name ?? 'deck'}"</KTitle>
      <p className="hint">
        Double click a card to add it, or check several and press "Add all
        selected". Added and deleted cards are skipped.
      </p>
      <DeckItemsTable
        key={tableKey}
        items={deck?.items ?? []}
        statuses={statuses}
        tableProps={{
          selectable: true,
          onRowDoubleClick: (row) => add([Number(row.key)]),
          selectActions: [
            {
              iconLeft: 'square-plus',
              children: 'Add all selected',
              action: (rows) => add(rows.map((row) => Number(row.key))),
            },
          ],
        }}
      />
    </KModal>
  );
}
