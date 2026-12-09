import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { canReadDeck } from '../decks/can-read-deck';
import { DeckEntity } from '../decks/deck.entity';
import { UserDeckEntity } from './user-deck.entity';

/** Decks saved to the user's account (`UserDeck` table) */
@Injectable()
export class UserDecksService {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  /** Saves deck `deckId` to the account. Already saved is fine. `404` if the user can't read it */
  async add(userId: number, deckId: number): Promise<void> {
    const deck = await this.dataSource.manager.findOneBy(DeckEntity, { id: deckId });
    if (!deck || !canReadDeck(deck, userId)) {
      throw new NotFoundException(`Deck ${deckId} not found`);
    }
    await this.dataSource
      .createQueryBuilder()
      .insert()
      .into(UserDeckEntity)
      .values({ user_id: userId, deck_id: deckId })
      .orIgnore()
      .execute();
  }

  /** Removes deck `deckId` from the account (the deck itself stays). `404` if not saved */
  async remove(userId: number, deckId: number): Promise<void> {
    const { affected } = await this.dataSource.manager.delete(UserDeckEntity, {
      user_id: userId,
      deck_id: deckId,
    });
    if (!affected) throw new NotFoundException(`Deck ${deckId} is not in your decks`);
  }
}
