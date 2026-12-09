import type { DeckDto } from '@repeater/shared';
import type { DeckEntity } from '../decks/deck.entity';

/** Public deck fields (no `user_id`) */
export const toDeckDto = ({ id, name, description, is_public, user_id }: DeckEntity): DeckDto => ({
  id,
  name,
  description,
  is_public,
  user_id,
});
