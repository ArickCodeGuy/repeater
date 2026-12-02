import { ForbiddenException, NotFoundException } from '@nestjs/common';
import type { EntityManager } from 'typeorm';
import { DeckEntity } from './deck.entity';

/**
 * Deck `id` locked for the rest of the transaction (concurrent updates/deletes wait).
 * Throws `404` if it doesn't exist, `403` if it belongs to another user.
 */
export async function findOwnDeck(
  manager: EntityManager,
  userId: number,
  id: number,
): Promise<DeckEntity> {
  const deck = await manager.findOne(DeckEntity, {
    where: { id },
    lock: { mode: 'pessimistic_write' },
  });
  if (!deck) throw new NotFoundException(`Deck ${id} not found`);
  if (deck.user_id !== userId) throw new ForbiddenException('This deck belongs to another user');
  return deck;
}
