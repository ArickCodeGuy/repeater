import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { PlaylistEntity } from '../playlists/playlist.entity';
import { UserPlaylistEntity } from './user-playlist.entity';

/** Playlists saved to the user's account (`UserPlaylist` table) */
@Injectable()
export class UserPlaylistsService {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  /** Saves playlist `playlistId` to the account. Already saved is fine. `404` if it doesn't exist */
  async add(userId: number, playlistId: number): Promise<void> {
    const exists = await this.dataSource.manager.existsBy(PlaylistEntity, { id: playlistId });
    if (!exists) throw new NotFoundException(`Playlist ${playlistId} not found`);
    await this.dataSource
      .createQueryBuilder()
      .insert()
      .into(UserPlaylistEntity)
      .values({ user_id: userId, playlist_id: playlistId })
      .orIgnore()
      .execute();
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
