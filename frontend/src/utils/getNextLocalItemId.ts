import type { DeckItemDto } from '@repeater/shared';

/**
 * Id for a card created on this device: `-1`, `-2`, ...
 * Negative ids mark cards the server doesn't have yet; publishing creates them
 */
export function getNextLocalItemId(items: Pick<DeckItemDto, 'id'>[]): number {
  return Math.min(0, ...items.map((item) => item.id)) - 1;
}
