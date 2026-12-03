import type { DeckFullDto } from '@repeater/shared';
import { isLocalDeck } from './isLocalDeck';

/** Published deck that belongs to `userId`, so publishing updates it instead of creating a new one */
export function isOwnDeck(
  deck: Pick<DeckFullDto, 'id' | 'user_id'>,
  userId: number | null,
): boolean {
  return !isLocalDeck(deck) && userId !== null && deck.user_id === userId;
}
