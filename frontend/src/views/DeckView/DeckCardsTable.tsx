import type { DeckItemDto } from '@repeater/shared';
import { DeckItemsTable } from '../../components/DeckItemsTable/DeckItemsTable';
import type { DeckItemsTableColumn } from '../../components/DeckItemsTable/types';
import { useTableSelection } from '../../hooks/useTableSelection';

type Id = DeckItemDto['id'];

type DeckCardsTableProps = {
  items: DeckItemDto[];
  onEdit: (id: Id) => void;
  deleteItems: (ids: Id[]) => void;
  /** Only shows the cards: no actions, no selection */
  readOnly?: boolean;
};

/** Deck cards: edit on double click or row action, delete one or the checked ones */
export function DeckCardsTable({
  items,
  onEdit,
  deleteItems,
  readOnly = false,
}: DeckCardsTableProps) {
  const selection = useTableSelection<DeckItemsTableColumn>(
    items.map((item) => String(item.id)),
  );

  if (readOnly) return <DeckItemsTable items={items} />;

  return (
    <DeckItemsTable
      items={items}
      tableProps={{
        onRowDoubleClick: (row) => onEdit(Number(row.key)),
        actions: [
          {
            icon: 'pen',
            title: 'Edit item',
            action: (row) => onEdit(Number(row.key)),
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
  );
}
