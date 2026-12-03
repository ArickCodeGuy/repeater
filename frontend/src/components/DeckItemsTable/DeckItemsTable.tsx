import { KTable, type KTableBody, type KTableHead } from 'figmaclone-uikit';
import { deckItemContentToText } from '../../utils/deckItemContentToText';
import { parseDeckItemContent } from '../../utils/parseDeckItemContent';
import type { DeckItemsTableColumn, DeckItemsTableProps } from './types';

const HEAD: KTableHead<DeckItemsTableColumn> = [
  { key: 'id', content: 'Id' },
  { key: 'question', content: 'Question' },
  { key: 'answer', content: 'Answer' },
];

const SUCCESS_HEAD: KTableHead<DeckItemsTableColumn> = [
  ...HEAD,
  { key: 'success', content: 'Success rate' },
];

const toText = (json: string) => deckItemContentToText(parseDeckItemContent(json));

/**
 * `DeckItem`s as a table: id, question and answer as text, optionally success rate.
 * Never practiced cards have an empty success rate, sorted last.
 */
export function DeckItemsTable({ items, successRates }: DeckItemsTableProps) {
  const body: KTableBody<DeckItemsTableColumn> = items.map((item) => ({
    key: String(item.id),
    content: {
      id: item.id,
      question: toText(item.question),
      answer: toText(item.answer),
      success: successRates?.get(item.id) ?? null,
    },
  }));

  return (
    <KTable
      head={successRates ? SUCCESS_HEAD : HEAD}
      body={body}
      pageSize={20}
      emptyText="No cards yet"
    />
  );
}
