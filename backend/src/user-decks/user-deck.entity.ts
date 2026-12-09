import type { UserDeck } from '@repeater/shared';
import { Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { DeckEntity } from '../decks/deck.entity';
import { UserEntity } from '../users/user.entity';

/** Decks saved to a user's account. Deleting the user or the deck deletes the row */
@Entity('UserDeck')
export class UserDeckEntity implements UserDeck {
  @PrimaryColumn()
  user_id: number;

  @PrimaryColumn()
  deck_id: number;

  @ManyToOne(() => UserEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user?: UserEntity;

  @ManyToOne(() => DeckEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'deck_id' })
  deck?: DeckEntity;
}
