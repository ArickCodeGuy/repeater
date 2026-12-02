import { BadRequestException } from '@nestjs/common';
import { In, type EntityManager } from 'typeorm';
import { findDuplicate } from '../utils/find-duplicate';
import { DeckItemEntity } from './deck-item.entity';

/**
 * Deletes items `ids` of deck `deckId`.
 * Throws `400` if an id is listed twice or does not belong to `deckId` (then nothing is deleted).
 * Run inside a transaction.
 */
export async function deleteDeckItems(
  manager: EntityManager,
  deckId: number,
  ids: number[],
): Promise<void> {
  if (!ids.length) return;

  const duplicate = findDuplicate(ids);
  if (duplicate !== undefined) {
    throw new BadRequestException(`Item ${duplicate} is listed more than once in delete_items`);
  }

  const found = await manager.findBy(DeckItemEntity, { id: In(ids), deck_id: deckId });
  const foundIds = new Set(found.map((item) => item.id));
  const missing = ids.find((id) => !foundIds.has(id));
  if (missing !== undefined) {
    throw new BadRequestException(`Item ${missing} does not belong to deck ${deckId}`);
  }

  await manager.delete(DeckItemEntity, { id: In(ids), deck_id: deckId });
}
