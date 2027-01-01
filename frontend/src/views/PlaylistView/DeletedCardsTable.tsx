import type { DeckItemDto } from '@repeater/shared';
import { DeckItemsTable } from '../../components/DeckItemsTable/DeckItemsTable';
import type {
  DeckItemsTableActions,
  DeckItemsTableColumn,
} from '../../components/DeckItemsTable/types';
import { useTableSelection } from '../../hooks/useTableSelection';
import type { usePlaylistForm } from './usePlaylistForm';

type KeyRow = { key: string | number };
const toId = (row: KeyRow) => Number(row.key);

type DeletedCardsTableProps = {
  items: DeckItemDto[];
  form: ReturnType<typeof usePlaylistForm>;
  /** Row actions on the card in the deck, after the playlist ones */
  itemActions: DeckItemsTableActions;
};

/** Deleted cards with row actions, and "To Added cards" for the checked rows */
export function DeletedCardsTable({
  items,
  form,
  itemActions,
}: DeletedCardsTableProps) {
  const selection = useTableSelection<DeckItemsTableColumn>(
    items.map((item) => String(item.id)),
  );

  return (
    <DeckItemsTable
      items={items}
      tableProps={{
        selectable: true,
        selectedRows: selection.selectedRows,
        onSelectedRowsChange: selection.onSelectedRowsChange,
        selectActions: [
          {
            iconLeft: 'circle-plus',
            children: 'To "Added cards"',
            action: (rows) => {
              form.moveToAdded(rows.map(toId));
              selection.clear();
            },
          },
        ],
        actions: [
          {
            icon: 'circle-plus',
            title: 'To "Added cards"',
            action: (row) => form.moveToAdded([toId(row)]),
          },
          {
            icon: 'circle-minus',
            title: 'Remove item',
            action: (row) => form.removeDeleted(toId(row)),
          },
          ...itemActions,
        ],
      }}
    />
  );
}
