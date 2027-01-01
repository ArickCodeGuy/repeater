import type { DeckFullDto, DeckItem, DeckItemDto } from '@repeater/shared';

/** Items of `deck` with `ids`, in `ids` order. Ids missing from the deck are skipped */
export function getDeckItemsByIds(
  deck: DeckFullDto | undefined,
  ids: DeckItem['id'][],
): DeckItemDto[] {
  if (!deck) return [];
  const byId = new Map(deck.items.map((item) => [item.id, item]));
  return ids.flatMap((id) => byId.get(id) ?? []);
}
