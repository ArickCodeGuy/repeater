import type { DeckEntity } from './deck.entity';

/** Public decks are readable by anyone, private ones only by the owner */
export const canReadDeck = (deck: DeckEntity, userId: number | undefined): boolean =>
  deck.is_public || deck.user_id === userId;
