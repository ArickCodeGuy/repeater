import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { canReadDeck } from '../decks/can-read-deck';
import { DeckEntity } from '../decks/deck.entity';
import { assertUserDecksLimit } from './assert-user-decks-limit';
import { UserDeckEntity } from './user-deck.entity';

/** Decks saved to the user's account (`UserDeck` table) */
@Injectable()
export class UserDecksService {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  /**
   * Saves deck `deckId` to the account. Already saved is fine.
   * `404` if the user can't read it, `409` if the account has `MAX_USER_DECKS` decks already
   */
  add(userId: number, deckId: number): Promise<void> {
    return this.dataSource.transaction(async (manager) => {
      const deck = await manager.findOneBy(DeckEntity, { id: deckId });
      if (!deck || !canReadDeck(deck, userId)) {
        throw new NotFoundException(`Deck ${deckId} not found`);
      }
      const saved = await manager.existsBy(UserDeckEntity, { user_id: userId, deck_id: deckId });
      if (saved) return;
      await assertUserDecksLimit(manager, userId);
      await manager.insert(UserDeckEntity, { user_id: userId, deck_id: deckId });
    });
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
