import type { DeckItemDto } from '@repeater/shared';
import { KTitle } from 'figmaclone-uikit';
import { useState } from 'react';
import { CreateCardPopup } from '../../components/CreateCardPopup/CreateCardPopup';
import { DeckItemsTable } from '../../components/DeckItemsTable/DeckItemsTable';
import type { DeckItemsTableColumn } from '../../components/DeckItemsTable/types';
import { useTableSelection } from '../../hooks/useTableSelection';
import { useEditCard } from './useEditCard';

type Id = DeckItemDto['id'];

type DeckCardsSectionProps = {
  items: DeckItemDto[];
  addCard: (question: string, answer: string) => void;
  updateItem: (id: Id, question: string, answer: string) => void;
  deleteItems: (ids: Id[]) => void;
};

/** "Cards": table with row and group actions, new card and edit card popups */
export function DeckCardsSection({
  items,
  addCard,
  updateItem,
  deleteItems,
}: DeckCardsSectionProps) {
  const [isCreateCardShown, setCreateCardShown] = useState(false);
  const edit = useEditCard(items);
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
          onRowDoubleClick: (row) => edit.open(Number(row.key)),
          actions: [
            {
              icon: 'pen',
              title: 'Edit item',
              action: (row) => edit.open(Number(row.key)),
            },
            {
              icon: 'trash',
              title: 'Delete item',
              action: (row) => deleteItems([Number(row.key)]),
            },
          ],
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
        onSubmit={addCard}
      />
      {edit.card && (
        <CreateCardPopup
          key={edit.key}
          isShown={edit.isShown}
          close={edit.close}
          card={edit.card}
          onSubmit={(question, answer) =>
            edit.card && updateItem(edit.card.id, question, answer)
          }
        />
      )}
    </>
  );
}
