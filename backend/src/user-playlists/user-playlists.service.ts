import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { MAX_USER_PLAYLISTS } from '@repeater/shared';
import { DataSource } from 'typeorm';
import { PlaylistEntity } from '../playlists/playlist.entity';
import { UserEntity } from '../users/user.entity';
import { UserPlaylistEntity } from './user-playlist.entity';

/** Playlists saved to the user's account (`UserPlaylist` table) */
@Injectable()
export class UserPlaylistsService {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  /**
   * Saves playlist `playlistId` to the account. Already saved is fine.
   * `404` if it doesn't exist, `409` if the account already has `MAX_USER_PLAYLISTS`
   */
  add(userId: number, playlistId: number): Promise<void> {
    return this.dataSource.transaction(async (manager) => {
      const exists = await manager.existsBy(PlaylistEntity, { id: playlistId });
      if (!exists) throw new NotFoundException(`Playlist ${playlistId} not found`);
      // Locks the user: concurrent adds wait, so the limit can't be passed
      await manager.findOne(UserEntity, {
        where: { id: userId },
        lock: { mode: 'pessimistic_write' },
      });
      const saved = await manager.existsBy(UserPlaylistEntity, {
        user_id: userId,
        playlist_id: playlistId,
      });
      if (saved) return;
      const count = await manager.countBy(UserPlaylistEntity, { user_id: userId });
      if (count >= MAX_USER_PLAYLISTS) {
        throw new ConflictException(
          `You can save at most ${MAX_USER_PLAYLISTS} playlists. Remove one first`,
        );
      }
      await manager.insert(UserPlaylistEntity, { user_id: userId, playlist_id: playlistId });
    });
  }

  /** Removes playlist `playlistId` from the account (the playlist stays). `404` if not saved */
  async remove(userId: number, playlistId: number): Promise<void> {
    const { affected } = await this.dataSource.manager.delete(UserPlaylistEntity, {
      user_id: userId,
      playlist_id: playlistId,
    });
    if (!affected) throw new NotFoundException(`Playlist ${playlistId} is not in your playlists`);
  }
}
