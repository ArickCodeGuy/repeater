import type { DeckFullDto } from '@repeater/shared';

/**
 * Old item id -> id after publishing `oldDeck` as `newDeck`.
 * - Created as a new deck (id changed): matched by position, the server keeps the order.
 * - Updated (same id): existing ids stay; cards created on this device (negative ids)
 *   are matched in order to the items the server added.
 */
export function matchPublishedItemIds(
  oldDeck: DeckFullDto,
  newDeck: DeckFullDto,
): Map<number, number> {
  if (oldDeck.id !== newDeck.id) {
    return new Map(
      oldDeck.items.flatMap((item, i) => {
        const id = newDeck.items[i]?.id;
        return id === undefined ? [] : [[item.id, id] as const];
      }),
    );
  }

  const oldIds = new Set(oldDeck.items.map((item) => item.id));
  const added = newDeck.items.filter((item) => !oldIds.has(item.id));
  const local = oldDeck.items.filter((item) => item.id < 0);
  const newIds = new Set(newDeck.items.map((item) => item.id));

  return new Map([
    ...oldDeck.items
      .filter((item) => item.id > 0 && newIds.has(item.id))
      .map((item) => [item.id, item.id] as const),
    ...local.flatMap((item, i) =>
      added[i] ? [[item.id, added[i].id] as const] : [],
    ),
  ]);
}
