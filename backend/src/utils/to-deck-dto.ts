import type { DeckDto } from '@repeater/shared';
import type { DeckEntity } from '../decks/deck.entity';

/** Public deck fields (no `user_id`) */
export const toDeckDto = ({ id, name, description, version }: DeckEntity): DeckDto => ({
  id,
  name,
  description,
  version,
});
