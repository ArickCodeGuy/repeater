import type { DeckFullDto } from '@repeater/shared';
import type { DeckEntity } from '../decks/deck.entity';
import type { DeckItemEntity } from '../decks/deck-item.entity';
import { toDeckDto } from './to-deck-dto';

export const toDeckFullDto = (deck: DeckEntity, items: DeckItemEntity[]): DeckFullDto => ({
  ...toDeckDto(deck),
  user_id: deck.user_id,
  items: items.map(({ id, question, answer }) => ({ id, question, answer })),
});
