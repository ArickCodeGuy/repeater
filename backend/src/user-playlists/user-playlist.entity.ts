import type { UserPlaylists } from '@repeater/shared';
import { Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { PlaylistEntity } from '../playlists/playlist.entity';
import { UserEntity } from '../users/user.entity';

/** Playlists saved to a user's account. Deleting the user or the playlist deletes the row */
@Entity('UserPlaylist')
export class UserPlaylistEntity implements UserPlaylists {
  @PrimaryColumn()
  user_id: number;

  @PrimaryColumn()
  playlist_id: number;

  @ManyToOne(() => UserEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user?: UserEntity;

  @ManyToOne(() => PlaylistEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'playlist_id' })
  playlist?: PlaylistEntity;
}
