import type { Playlist } from '@repeater/shared';
import { KTitle } from 'figmaclone-uikit';
import { useState } from 'react';
import { AddFromDeckPopup } from '../../components/AddFromDeckPopup/AddFromDeckPopup';
import { DeckItemsTable } from '../../components/DeckItemsTable/DeckItemsTable';
import { getDeckItemsByIds } from '../../utils/getDeckItemsByIds';
import { getSuccessRate } from '../../utils/getSuccessRate';
import type { usePlaylistForm } from './usePlaylistForm';

const toId = (row: { key: string | number }) => Number(row.key);

type AddedCardsSectionProps = {
  playlist: Playlist;
  form: ReturnType<typeof usePlaylistForm>;
};

/** "Added cards": title actions, table with success rates and row actions, "Add from table" popup */
export function AddedCardsSection({ playlist, form }: AddedCardsSectionProps) {
  const [isAddShown, setAddShown] = useState(false);

  const addedItems = getDeckItemsByIds(form.deck, form.items);
  const stats = new Map(
    playlist.stats.item_stats.map((stat) => [stat.id, stat]),
  );
  const successRates = new Map(
    addedItems.map((item) => [item.id, getSuccessRate(stats.get(item.id))]),
  );
  // Only cards that are neither added nor deleted can be picked
  const usedIds = new Set([...form.items, ...form.deletedItems]);
  const availableItems = (form.deck?.items ?? []).filter(
    (item) => !usedIds.has(item.id),
  );

  return (
    <>
      <KTitle
        actions={[
          { iconLeft: 'trash', title: 'Remove All', onClick: form.removeAll },
          {
            iconLeft: 'table-list',
            title: 'Add from deck',
            onClick: () => setAddShown(true),
          },
          { iconLeft: 'square-plus', title: 'Add all', onClick: form.addAll },
        ]}
      >
        Added cards ({addedItems.length})
      </KTitle>
      <DeckItemsTable
        items={addedItems}
        successRates={successRates}
        tableProps={{
          selectable: true,
          selectActions: [
            {
              iconLeft: 'circle-minus',
              children: 'Remove selected',
              action: (rows) => form.removeItems(rows.map(toId)),
            },
            {
              iconLeft: 'ban',
              children: 'Move selected to "Deleted cards"',
              action: (rows) => form.moveToDeleted(rows.map(toId)),
            },
          ],
          actions: [
            {
              icon: 'circle-minus',
              title: 'Remove item',
              action: (row) => form.removeItems([toId(row)]),
            },
            {
              icon: 'ban',
              title: 'Move to "Deleted cards"',
              action: (row) => form.moveToDeleted([toId(row)]),
            },
          ],
        }}
      />
      <AddFromDeckPopup
        isShown={isAddShown}
        close={() => setAddShown(false)}
        deckName={form.deck?.name}
        items={availableItems}
        onAdd={form.addFromTable}
      />
    </>
  );
}
