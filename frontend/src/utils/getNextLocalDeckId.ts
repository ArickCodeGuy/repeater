import type { DeckDto } from '@repeater/shared';
import { NEW_ID } from './newId';

/** Id for a new local deck: below every existing id and below `NEW_ID`, so `-2`, `-3`, ... */
export function getNextLocalDeckId(decks: Pick<DeckDto, 'id'>[]): number {
  return Math.min(NEW_ID, ...decks.map((deck) => deck.id)) - 1;
}
