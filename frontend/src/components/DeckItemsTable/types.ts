import type { DeckItemDto } from '@repeater/shared';

export type DeckItemsTableProps = {
  items: DeckItemDto[];
  /** Adds a "Success rate" column. Value by item id: `"75%"`, or `null` if never practiced */
  successRates?: Map<DeckItemDto['id'], string | null>;
};

export type DeckItemsTableColumn = 'id' | 'question' | 'answer' | 'success';
