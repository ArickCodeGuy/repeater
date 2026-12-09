import { NotFoundException } from '@nestjs/common';
import type { EntityManager } from 'typeorm';
import { PlaylistEntity } from './playlist.entity';

/**
 * Playlist `id` if it belongs to user `userId`, otherwise `404`: other users' playlists look missing.
 * `lock`: the row stays locked until the transaction ends, so concurrent updates wait
 */
export async function findOwnPlaylist(
  manager: EntityManager,
  userId: number,
  id: number,
  { lock = false } = {},
): Promise<PlaylistEntity> {
  const playlist = await manager.findOne(PlaylistEntity, {
    where: { id, user_id: userId },
    ...(lock ? { lock: { mode: 'pessimistic_write' as const } } : {}),
  });
  if (!playlist) throw new NotFoundException(`Playlist ${id} not found`);
  return playlist;
}
