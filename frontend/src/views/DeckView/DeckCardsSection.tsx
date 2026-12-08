import type { DeckItemDto } from '@repeater/shared';
import { KTitle } from 'figmaclone-uikit';
import { useState } from 'react';
import { CreateCardPopup } from '../../components/CreateCardPopup/CreateCardPopup';
import { DeckItemsTable } from '../../components/DeckItemsTable/DeckItemsTable';
import type { DeckItemsTableColumn } from '../../components/DeckItemsTable/types';
import { useTableSelection } from '../../hooks/useTableSelection';

type DeckCardsSectionProps = {
  items: DeckItemDto[];
  addCard: (question: string, answer: string) => void;
  deleteItems: (ids: DeckItemDto['id'][]) => void;
};

/** "Cards": table with "Delete selected", "Create new card" popup */
export function DeckCardsSection({
  items,
  addCard,
  deleteItems,
}: DeckCardsSectionProps) {
  const [isCreateCardShown, setCreateCardShown] = useState(false);
  const selection = useTableSelection<DeckItemsTableColumn>(
    items.map((item) => String(item.id)),
  );

  return (
    <>
      <KTitle
        actions={[
          {
            iconLeft: 'plus',
            title: 'Create new card',
            onClick: () => setCreateCardShown(true),
          },
        ]}
      >
        Cards ({items.length})
      </KTitle>
      <DeckItemsTable
        items={items}
        tableProps={{
          selectable: true,
          selectedRows: selection.selectedRows,
          onSelectedRowsChange: selection.onSelectedRowsChange,
          selectActions: [
            {
              iconLeft: 'trash',
              children: 'Delete selected',
              action: (rows) => {
                deleteItems(rows.map((row) => Number(row.key)));
                selection.clear();
              },
            },
          ],
        }}
      />
      <CreateCardPopup
        isShown={isCreateCardShown}
        close={() => setCreateCardShown(false)}
        onCreate={addCard}
      />
    </>
  );
}
