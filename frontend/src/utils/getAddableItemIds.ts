import type { DeckFullDto, DeckItem } from '@repeater/shared';
import { filterNewItemIds } from './filterNewItemIds';

/** Ids of `deck` items not in `items` and not in `deletedItems` (deleted can't be added), in deck order */
export function getAddableItemIds(
  deck: DeckFullDto | undefined,
  items: DeckItem['id'][],
  deletedItems: DeckItem['id'][],
): DeckItem['id'][] {
  const deckIds = (deck?.items ?? []).map((item) => item.id);
  return filterNewItemIds(deckIds, items, deletedItems);
}
