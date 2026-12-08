import type { Playlist } from '@repeater/shared';
import { KTitle } from 'figmaclone-uikit';
import { useState } from 'react';
import { AddFromDeckPopup } from '../../components/AddFromDeckPopup/AddFromDeckPopup';
import { getAddableItemIds } from '../../utils/getAddableItemIds';
import { getDeckItemsByIds } from '../../utils/getDeckItemsByIds';
import { getSuccessRate } from '../../utils/getSuccessRate';
import { AddedCardsTable } from './AddedCardsTable';
import type { usePlaylistForm } from './usePlaylistForm';

type AddedCardsSectionProps = {
  playlist: Playlist;
  form: ReturnType<typeof usePlaylistForm>;
};

/** "Added cards": title actions, table with success rates, "Add from deck" popup */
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
  const availableItems = getDeckItemsByIds(
    form.deck,
    getAddableItemIds(form.deck, form.items, form.deletedItems),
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
      <AddedCardsTable
        items={addedItems}
        successRates={successRates}
        form={form}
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
