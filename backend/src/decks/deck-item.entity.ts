import type { DeckItem } from '@repeater/shared';
import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { DeckEntity } from './deck.entity';

@Entity('DeckItem')
export class DeckItemEntity implements DeckItem {
  @PrimaryGeneratedColumn()
  id: number;

  /** JSON string, parsed as `DeckItemContent` */
  @Column({ type: 'text' })
  question: string;

  /** JSON string, parsed as `DeckItemContent` */
  @Column({ type: 'text' })
  answer: string;

  @Index()
  @Column()
  deck_id: number;

  /** Deleting a deck deletes its items */
  @ManyToOne(() => DeckEntity, (deck) => deck.items, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'deck_id' })
  deck?: DeckEntity;
}
