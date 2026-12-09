import { ConflictException } from '@nestjs/common';
import { MAX_USER_PLAYLISTS } from '@repeater/shared';
import type { EntityManager } from 'typeorm';
import { UserEntity } from '../users/user.entity';
import { UserPlaylistEntity } from './user-playlist.entity';

/**
 * Throws `409` if user `userId` already has `MAX_USER_PLAYLISTS` playlists saved.
 * Locks the user row until the transaction ends: concurrent adds wait,
 * so call it in the transaction that inserts the `UserPlaylist` row
 */
export async function assertUserPlaylistsLimit(
  manager: EntityManager,
  userId: number,
): Promise<void> {
  await manager.findOne(UserEntity, { where: { id: userId }, lock: { mode: 'pessimistic_write' } });
  const count = await manager.countBy(UserPlaylistEntity, { user_id: userId });
  if (count >= MAX_USER_PLAYLISTS) {
    throw new ConflictException(
      `You can save at most ${MAX_USER_PLAYLISTS} playlists. Remove one first`,
    );
  }
}
