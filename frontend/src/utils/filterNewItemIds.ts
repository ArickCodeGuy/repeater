import type { DeckItem } from '@repeater/shared';

/**
 * `ids` that can be added to a playlist: not in `items` yet and not in `deletedItems`
 * (deleted cards can't be added). Repeats are dropped, order is kept.
 */
export function filterNewItemIds(
  ids: DeckItem['id'][],
  items: DeckItem['id'][],
  deletedItems: DeckItem['id'][],
): DeckItem['id'][] {
  const taken = new Set([...items, ...deletedItems]);
  return ids.filter((id) => {
    if (taken.has(id)) return false;
    taken.add(id); // Drops later repeats of the same id
    return true;
  });
}
