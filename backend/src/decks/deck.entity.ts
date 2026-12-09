import type { Deck } from '@repeater/shared';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { UserEntity } from '../users/user.entity';
import { DeckItemEntity } from './deck-item.entity';

@Entity('Deck')
export class DeckEntity implements Deck {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'text', default: '' })
  description: string;

  /** Readable by other users. Changed by `/deck/publish` and `/deck/unpublish` */
  @Column({ default: false })
  is_public: boolean;

  @Column()
  user_id: number;

  @ManyToOne(() => UserEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user?: UserEntity;

  @OneToMany(() => DeckItemEntity, (item) => item.deck)
  items?: DeckItemEntity[];
}
