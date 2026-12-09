import type { DeckFullDto } from '@repeater/shared';
import type { DeckFile } from '../types';

/** `deck` as written by "Download as JSON": card sides as objects, no ids */
export function deckToFile(deck: DeckFullDto): DeckFile {
  return {
    name: deck.name,
    description: deck.description,
    items: deck.items.map((item) => ({
      question: JSON.parse(item.question) as unknown,
      answer: JSON.parse(item.answer) as unknown,
    })),
  };
}
