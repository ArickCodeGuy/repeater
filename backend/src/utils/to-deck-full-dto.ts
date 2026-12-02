import type { DeckFullDto } from '@repeater/shared';
import type { DeckEntity } from '../decks/deck.entity';
import type { DeckItemEntity } from '../decks/deck-item.entity';

export const toDeckFullDto = (deck: DeckEntity, items: DeckItemEntity[]): DeckFullDto => ({
  id: deck.id,
  name: deck.name,
  description: deck.description,
  version: deck.version,
  items: items.map(({ id, question, answer }) => ({ id, question, answer })),
});
