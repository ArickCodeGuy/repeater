import type { Playlist } from '@repeater/shared';
import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

/** Empty `PlaylistDto['stats']`, serialized */
export const EMPTY_PLAYLIST_STATS = JSON.stringify({ item_stats: [] });

@Entity('Playlist')
export class PlaylistEntity implements Playlist {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'text', default: '' })
  description: string;

  /** Not a foreign key: the deck may be deleted or never published */
  @Index()
  @Column()
  deck_id: number;

  @Column('int', { array: true, default: () => "'{}'" })
  items: number[];

  @Column('int', { array: true, default: () => "'{}'" })
  deleted_items: number[];

  /** JSON string of `PlaylistDto['stats']` */
  @Column({ type: 'text', default: EMPTY_PLAYLIST_STATS })
  stats: string;
}
