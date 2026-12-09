import { ConflictException } from '@nestjs/common';
import { MAX_USER_PLAYLISTS } from '@repeater/shared';
import type { EntityManager } from 'typeorm';
import { UserEntity } from '../users/user.entity';
import { PlaylistEntity } from './playlist.entity';

/**
 * Throws `409` if user `userId` already has `MAX_USER_PLAYLISTS` online playlists.
 * Locks the user row until the transaction ends: concurrent creates wait,
 * so call it in the transaction that creates the playlist
 */
export async function assertPlaylistsLimit(manager: EntityManager, userId: number): Promise<void> {
  await manager.findOne(UserEntity, { where: { id: userId }, lock: { mode: 'pessimistic_write' } });
  const count = await manager.countBy(PlaylistEntity, { user_id: userId });
  if (count >= MAX_USER_PLAYLISTS) {
    throw new ConflictException(
      `You can have at most ${MAX_USER_PLAYLISTS} online playlists. Delete one first`,
    );
  }
}
