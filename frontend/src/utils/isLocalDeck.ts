import type { DeckDto } from '@repeater/shared';

/** Local decks exist only on this device and have negative ids (`-1`, `-2`, ...) */
export function isLocalDeck(deck: Pick<DeckDto, 'id'>): boolean {
  return deck.id < 0;
}
