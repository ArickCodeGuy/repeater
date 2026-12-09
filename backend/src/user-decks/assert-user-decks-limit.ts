import { ConflictException } from '@nestjs/common';
import { MAX_USER_DECKS } from '@repeater/shared';
import type { EntityManager } from 'typeorm';
import { UserEntity } from '../users/user.entity';
import { UserDeckEntity } from './user-deck.entity';

/**
 * Throws `409` if user `userId` already has `MAX_USER_DECKS` decks saved.
 * Locks the user row until the transaction ends: concurrent adds wait,
 * so call it in the transaction that inserts the `UserDeck` row
 */
export async function assertUserDecksLimit(manager: EntityManager, userId: number): Promise<void> {
  await manager.findOne(UserEntity, { where: { id: userId }, lock: { mode: 'pessimistic_write' } });
  const count = await manager.countBy(UserDeckEntity, { user_id: userId });
  if (count >= MAX_USER_DECKS) {
    throw new ConflictException(
      `You can have at most ${MAX_USER_DECKS} online decks. Remove one from your online decks first`,
    );
  }
}
