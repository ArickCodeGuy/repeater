import type { Playlist } from '@repeater/shared';
import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { UserEntity } from '../users/user.entity';

/** Empty `PlaylistFullDto['stats']`, serialized */
export const EMPTY_PLAYLIST_STATS = JSON.stringify({
  item_stats: [],
  total_time: 0,
  play_count: 0,
});

/** Online playlist of user `user_id` */
@Entity('Playlist')
export class PlaylistEntity implements Playlist {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'text', default: '' })
  description: string;

  /** Owner: only they can read, play, update or delete the playlist */
  @Index()
  @Column()
  user_id: number;

  /** Deleting the user deletes their playlists */
  @ManyToOne(() => UserEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user?: UserEntity;

  /** Not a foreign key: the deck may be deleted or never published */
  @Index()
  @Column()
  deck_id: number;

  @Column('int', { array: true, default: () => "'{}'" })
  items: number[];

  @Column('int', { array: true, default: () => "'{}'" })
  deleted_items: number[];

  /** JSON string of `PlaylistFullDto['stats']` */
  @Column({ type: 'text', default: EMPTY_PLAYLIST_STATS })
  stats: string;
}
