import { BadRequestException } from '@nestjs/common';
import { NEW_DECK_ITEM_ID, type DeckItemDto } from '@repeater/shared';
import { In, type EntityManager } from 'typeorm';
import { findDuplicate } from '../utils/find-duplicate';
import { DeckItemEntity } from './deck-item.entity';

/**
 * Creates items with `id === -1` and updates the others.
 * Throws `400` if an existing id is listed twice or does not belong to `deckId`.
 * Run inside a transaction: on error nothing is saved.
 */
export async function saveDeckItems(
  manager: EntityManager,
  deckId: number,
  items: DeckItemDto[],
): Promise<void> {
  const existingIds = items.map((item) => item.id).filter((id) => id !== NEW_DECK_ITEM_ID);

  const duplicate = findDuplicate(existingIds);
  if (duplicate !== undefined) {
    throw new BadRequestException(`Item ${duplicate} is listed more than once`);
  }

  const found = existingIds.length
    ? await manager.findBy(DeckItemEntity, { id: In(existingIds), deck_id: deckId })
    : [];
  const byId = new Map(found.map((item) => [item.id, item]));

  const toSave = items.map(({ id, question, answer }) => {
    if (id === NEW_DECK_ITEM_ID) {
      return manager.create(DeckItemEntity, { question, answer, deck_id: deckId });
    }
    const item = byId.get(id);
    if (!item) {
      throw new BadRequestException(`Item ${id} does not belong to deck ${deckId}`);
    }
    return Object.assign(item, { question, answer });
  });

  if (toSave.length) await manager.save(DeckItemEntity, toSave);
}
