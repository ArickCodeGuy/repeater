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

type AddedCardsTableProps = {
  items: DeckItemDto[];
  successRates: Map<DeckItemDto['id'], string | null>;
  /** `"Yes"` / `"No"` for the last answer, `null` if never practiced */
  lastPlays: Map<DeckItemDto['id'], string | null>;
  form: ReturnType<typeof usePlaylistForm>;
  /** Row actions on the card in the deck, after the playlist ones */
  itemActions: DeckItemsTableActions;
  /** Answers only in a tooltip of their cell */
  hideAnswers: boolean;
};

/** Added cards with row actions and the same actions for the checked rows */
export function AddedCardsTable({
  items,
  successRates,
  lastPlays,
  form,
  itemActions,
  hideAnswers,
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
      lastPlays={lastPlays}
      hideAnswers={hideAnswers}
      tableProps={{
        selectable: true,
        selectedRows: selection.selectedRows,
        onSelectedRowsChange: selection.onSelectedRowsChange,
        selectActions: [
          {
            iconLeft: 'circle-minus',
            children: 'Remove',
            action: groupAction(form.removeItems),
          },
          {
            iconLeft: 'ban',
            children: 'Move to "Deleted cards"',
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
          ...itemActions,
        ],
      }}
    />
  );
}
