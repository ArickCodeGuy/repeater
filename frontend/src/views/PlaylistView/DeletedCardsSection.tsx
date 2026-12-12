import { KTitle } from 'react-uikit';
import { DeckItemsTable } from '../../components/DeckItemsTable/DeckItemsTable';
import type { DeckItemsTableActions } from '../../components/DeckItemsTable/types';
import { getDeckItemsByIds } from '../../utils/getDeckItemsByIds';
import type { usePlaylistForm } from './usePlaylistForm';

type DeletedCardsSectionProps = {
  form: ReturnType<typeof usePlaylistForm>;
  /** Row actions on the card in the deck, after "Remove item" */
  itemActions: DeckItemsTableActions;
};

/** "Deleted cards": cards that can't be added. Removing one makes it addable again */
export function DeletedCardsSection({
  form,
  itemActions,
}: DeletedCardsSectionProps) {
  const deletedItems = getDeckItemsByIds(form.deck, form.deletedItems);

  return (
    <>
      <KTitle
        actionsPresetStyle="SECONDARY"
        actions={[
          {
            iconLeft: 'trash',
            title: 'Remove all',
            onClick: form.removeAllDeleted,
          },
        ]}
      >
        Deleted cards ({deletedItems.length})
      </KTitle>
      <DeckItemsTable
        items={deletedItems}
        tableProps={{
          actions: [
            {
              icon: 'circle-minus',
              title: 'Remove item',
              action: (row) => form.removeDeleted(Number(row.key)),
            },
            ...itemActions,
          ],
        }}
      />
    </>
  );
}
