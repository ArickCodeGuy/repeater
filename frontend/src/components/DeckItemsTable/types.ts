import type { DeckItemDto } from '@repeater/shared';

export type DeckItemsTableProps = {
  items: DeckItemDto[];
};

export type DeckItemsTableColumn = 'id' | 'question' | 'answer';
