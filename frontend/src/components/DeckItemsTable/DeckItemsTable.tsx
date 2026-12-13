import { KTable, type KTableBody, type KTableHead } from 'react-uikit';
import { deckItemContentToText } from '../../utils/deckItemContentToText';
import { parseDeckItemContent } from '../../utils/parseDeckItemContent';
import { HiddenAnswer } from './HiddenAnswer';
import type { DeckItemsTableColumn, DeckItemsTableProps } from './types';

const HEAD: KTableHead<DeckItemsTableColumn> = [
  { key: 'question', content: 'Question' },
  { key: 'answer', content: 'Answer', style: { minWidth: '400px' } },
];

const toText = (json: string) =>
  deckItemContentToText(parseDeckItemContent(json));

/**
 * `DeckItem`s as a table: question and answer as text,
 * optionally success rate, last play success and status. Empty cells are sorted last.
 * `hideAnswers`: each answer is only shown in a tooltip.
 */
export function DeckItemsTable({
  items,
  successRates,
  lastPlays,
  statuses,
  hideAnswers = false,
  tableProps,
}: DeckItemsTableProps) {
  const head: KTableHead<DeckItemsTableColumn> = [
    ...HEAD,
    ...(successRates
      ? [{ key: 'success' as const, content: 'Success rate' }]
      : []),
    ...(lastPlays
      ? [{ key: 'lastPlay' as const, content: 'Last play success' }]
      : []),
    ...(statuses ? [{ key: 'status' as const, content: 'Status' }] : []),
  ];

  const body: KTableBody<DeckItemsTableColumn> = items.map((item) => ({
    key: String(item.id),
    content: {
      question: toText(item.question),
      answer: hideAnswers ? (
        <HiddenAnswer text={toText(item.answer)} />
      ) : (
        toText(item.answer)
      ),
      success: successRates?.get(item.id) ?? null,
      lastPlay: lastPlays?.get(item.id) ?? null,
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
