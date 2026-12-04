import { KTable, type KTableBody, type KTableHead } from 'figmaclone-uikit';
import { deckItemContentToText } from '../../utils/deckItemContentToText';
import { parseDeckItemContent } from '../../utils/parseDeckItemContent';
import type { DeckItemsTableColumn, DeckItemsTableProps } from './types';

const HEAD: KTableHead<DeckItemsTableColumn> = [
  { key: 'id', content: 'Id' },
  { key: 'question', content: 'Question' },
  { key: 'answer', content: 'Answer' },
];

const toText = (json: string) =>
  deckItemContentToText(parseDeckItemContent(json));

/**
 * `DeckItem`s as a table: id, question and answer as text,
 * optionally success rate and status. Empty cells are sorted last.
 */
export function DeckItemsTable({
  items,
  successRates,
  statuses,
  tableProps,
}: DeckItemsTableProps) {
  const head: KTableHead<DeckItemsTableColumn> = [
    ...HEAD,
    ...(successRates
      ? [{ key: 'success' as const, content: 'Success rate' }]
      : []),
    ...(statuses ? [{ key: 'status' as const, content: 'Status' }] : []),
  ];

  const body: KTableBody<DeckItemsTableColumn> = items.map((item) => ({
    key: String(item.id),
    content: {
      id: item.id,
      question: toText(item.question),
      answer: toText(item.answer),
      success: successRates?.get(item.id) ?? null,
      status: statuses?.get(item.id) ?? null,
    },
  }));

  return (
    <KTable
      head={head}
      body={body}
      pageSize={20}
      emptyText="No cards yet"
      {...tableProps}
    />
  );
}
