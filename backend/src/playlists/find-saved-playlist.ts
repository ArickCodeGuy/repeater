import { NotFoundException } from '@nestjs/common';
import type { EntityManager } from 'typeorm';
import { UserPlaylistEntity } from '../user-playlists/user-playlist.entity';
import { PlaylistEntity } from './playlist.entity';

/**
 * Playlist `id` if it is saved to user `userId`'s playlists, otherwise `404`.
 * `lock`: the row stays locked until the transaction ends, so concurrent updates wait
 */
export async function findSavedPlaylist(
  manager: EntityManager,
  userId: number,
  id: number,
  { lock = false } = {},
): Promise<PlaylistEntity> {
  const saved = await manager.existsBy(UserPlaylistEntity, { user_id: userId, playlist_id: id });
  const playlist =
    saved &&
    (await manager.findOne(PlaylistEntity, {
      where: { id },
      ...(lock ? { lock: { mode: 'pessimistic_write' as const } } : {}),
    }));
  if (!playlist) throw new NotFoundException(`Playlist ${id} is not in your playlists`);
  return playlist;
}
