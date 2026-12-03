import type { DeckFullDto, DeckItem } from '@repeater/shared';

/** Ids of `deck` items not in `items` and not in `deletedItems` (deleted can't be added), in deck order */
export function getAddableItemIds(
  deck: DeckFullDto | undefined,
  items: DeckItem['id'][],
  deletedItems: DeckItem['id'][],
): DeckItem['id'][] {
  const taken = new Set([...items, ...deletedItems]);
  return (deck?.items ?? [])
    .map((item) => item.id)
    .filter((id) => !taken.has(id));
}
