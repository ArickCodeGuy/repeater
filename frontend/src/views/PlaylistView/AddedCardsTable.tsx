import type { DeckItemDto } from '@repeater/shared';
import { DeckItemsTable } from '../../components/DeckItemsTable/DeckItemsTable';
import type { DeckItemsTableColumn } from '../../components/DeckItemsTable/types';
import { useTableSelection } from '../../hooks/useTableSelection';
import type { usePlaylistForm } from './usePlaylistForm';

type KeyRow = { key: string | number };
const toId = (row: KeyRow) => Number(row.key);

type AddedCardsTableProps = {
  items: DeckItemDto[];
  successRates: Map<DeckItemDto['id'], string | null>;
  form: ReturnType<typeof usePlaylistForm>;
};

/** Added cards with row actions and the same actions for the checked rows */
export function AddedCardsTable({
  items,
  successRates,
  form,
}: AddedCardsTableProps) {
  const selection = useTableSelection<DeckItemsTableColumn>(
    items.map((item) => String(item.id)),
  );
  /** Runs `fn` on the checked cards, then unchecks them */
  const groupAction = (fn: (ids: number[]) => void) => (rows: KeyRow[]) => {
    fn(rows.map(toId));
    selection.clear();
  };

  return (
    <DeckItemsTable
      items={items}
      successRates={successRates}
      tableProps={{
        selectable: true,
        selectedRows: selection.selectedRows,
        onSelectedRowsChange: selection.onSelectedRowsChange,
        selectActions: [
          {
            iconLeft: 'circle-minus',
            children: 'Remove selected',
            action: groupAction(form.removeItems),
          },
          {
            iconLeft: 'ban',
            children: 'Move selected to "Deleted cards"',
            action: groupAction(form.moveToDeleted),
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
  );
}
