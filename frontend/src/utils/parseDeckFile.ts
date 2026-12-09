import { MAX_DECK_ITEMS, type DeckItemDto } from '@repeater/shared';
import type { DeckDraft } from '../types';
import { isDeckItemContentEmpty } from './isDeckItemContentEmpty';
import { CONTENT_CLASSES, parseDeckItemContent } from './parseDeckItemContent';

/** Same limits as the backend, so an imported deck can be published */
const MAX_NAME = 200;
const MAX_DESCRIPTION = 2000;
const MAX_SIDE = 10_000;

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/** One card side: an object like `{ "type": "String", "str": "…" }`, or the same as a JSON string */
function parseSide(value: unknown, where: string): string {
  const json = typeof value === 'string' ? value : JSON.stringify(value);
  if (json === undefined) throw new Error(`${where} is missing`);
  if (json.length > MAX_SIDE)
    throw new Error(`${where} is longer than ${MAX_SIDE} characters`);
  const content = parseDeckItemContent(json);
  if (!CONTENT_CLASSES.some((c) => c.type === content.type)) {
    throw new Error(
      `${where} is not supported card content (type "${content.type}")`,
    );
  }
  if (isDeckItemContentEmpty(content)) throw new Error(`${where} is empty`);
  return content.toString();
}

/**
 * Reads a deck file (see `DeckFile`). Cards get temporary negative ids, like new cards.
 * Throws an `Error` whose message says what is wrong
 */
export function parseDeckFile(text: string): DeckDraft {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('The file is not valid JSON');
  }
  if (!isObject(data))
    throw new Error('Expected a JSON object with "name" and "items"');

  const { name, description = '', items } = data;
  if (typeof name !== 'string' || !name.trim())
    throw new Error('"name" must be a non-empty text');
  if (name.length > MAX_NAME)
    throw new Error(`"name" is longer than ${MAX_NAME} characters`);
  if (typeof description !== 'string')
    throw new Error('"description" must be a text');
  if (description.length > MAX_DESCRIPTION) {
    throw new Error(
      `"description" is longer than ${MAX_DESCRIPTION} characters`,
    );
  }
  if (!Array.isArray(items)) throw new Error('"items" must be a list of cards');
  if (items.length > MAX_DECK_ITEMS) {
    throw new Error(`More than ${MAX_DECK_ITEMS} cards (${items.length})`);
  }

  const cards = items.map((item: unknown, i): DeckItemDto => {
    if (!isObject(item)) throw new Error(`Card ${i + 1} must be an object`);
    return {
      id: -(i + 1),
      question: parseSide(item.question, `Card ${i + 1}: question`),
      answer: parseSide(item.answer, `Card ${i + 1}: answer`),
    };
  });
  return { name: name.trim(), description, items: cards };
}
