import type { DeckItemDto } from '@repeater/shared';
import type { KTableProps } from 'react-uikit';

export type DeckItemsTableColumn =
  'question' | 'answer' | 'success' | 'lastPlay' | 'status';

export type DeckItemsTableProps = {
  items: DeckItemDto[];
  /** Adds a "Success rate" column. Value by item id: `"75%"`, or `null` if never practiced */
  successRates?: Map<DeckItemDto['id'], string | null>;
  /** Adds a "Last play success" column. Value by item id: `"Yes"`, `"No"`, or `null` if never practiced */
  lastPlays?: Map<DeckItemDto['id'], string | null>;
  /** Adds a "Status" column. Value by item id, e.g. `"Added"`, or `null` for none */
  statuses?: Map<DeckItemDto['id'], string | null>;
  /** Answers are only shown in a tooltip of their cell, e.g. to test yourself */
  hideAnswers?: boolean;
  /** Passed to `KTable`. Row `key` is the item id as a string */
  tableProps?: Pick<
    KTableProps<DeckItemsTableColumn>,
    | 'selectable'
    | 'selectedRows'
    | 'onSelectedRowsChange'
    | 'selectActions'
    | 'onRowDoubleClick'
    | 'actions'
  >;
};

/** Row actions of `DeckItemsTable`. `action` gets the row: its `key` is the item id */
export type DeckItemsTableActions = NonNullable<
  KTableProps<DeckItemsTableColumn>['actions']
>;
