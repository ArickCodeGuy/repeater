import type { DeckItemDto } from '@repeater/shared';

/** Ids of `serverItems` that are not in `items` any more: deleted on this device */
export function getDeletedItemIds(
  serverItems: Pick<DeckItemDto, 'id'>[],
  items: Pick<DeckItemDto, 'id'>[],
): DeckItemDto['id'][] {
  const kept = new Set(items.map((item) => item.id));
  return serverItems.map((item) => item.id).filter((id) => !kept.has(id));
}
