import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { MAX_DECK_ITEMS, NEW_DECK_ITEM_ID, type DeckDto, type DeckFullDto } from '@repeater/shared';
import { DataSource, type EntityManager } from 'typeorm';
import { toDeckDto } from '../utils/to-deck-dto';
import { assertUserDecksLimit } from '../user-decks/assert-user-decks-limit';
import { UserDeckEntity } from '../user-decks/user-deck.entity';
import { toDeckFullDto } from '../utils/to-deck-full-dto';
import { DeckEntity } from './deck.entity';
import { DeckItemEntity } from './deck-item.entity';
import type { DeckCreateDto } from './dto/deck-create.dto';
import type { DeckUpdateDto } from './dto/deck-update.dto';
import { deleteDeckItems } from './delete-deck-items';
import { findOwnDeck } from './find-own-deck';
import { saveDeckItems } from './save-deck-items';

@Injectable()
export class DecksService {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  /**
   * New decks are private until published, and saved to the owner's decks (`UserDeck`).
   * `409` if the owner already has `MAX_USER_DECKS` decks saved
   */
  create(userId: number, { name, description, items = [] }: DeckCreateDto): Promise<DeckFullDto> {
    const existing = items.find((item) => item.id !== NEW_DECK_ITEM_ID);
    if (existing) {
      throw new BadRequestException(
        `New deck can only have new items (id ${NEW_DECK_ITEM_ID}), got id ${existing.id}`,
      );
    }

    return this.dataSource.transaction(async (manager) => {
      // The new deck is saved to the owner's decks: refuse before creating it
      await assertUserDecksLimit(manager, userId);
      const deck = await manager.save(
        manager.create(DeckEntity, { name, description, user_id: userId }),
      );
      await manager.insert(UserDeckEntity, { user_id: userId, deck_id: deck.id });
      await saveDeckItems(manager, deck.id, items);
      return this.load(manager, deck);
    });
  }

  update(userId: number, body: DeckUpdateDto): Promise<DeckFullDto> {
    const { id, name, description, items = [], delete_items = [] } = body;
    const deleted = new Set(delete_items);
    const conflict = items.find((item) => deleted.has(item.id));
    if (conflict) {
      throw new BadRequestException(`Item ${conflict.id} is both in items and delete_items`);
    }

    return this.dataSource.transaction(async (manager) => {
      // Locked: concurrent changes of the same deck wait for this one
      const deck = await findOwnDeck(manager, userId, id);

      Object.assign(deck, { name, description });
      await manager.save(deck);
      await deleteDeckItems(manager, deck.id, delete_items);
      await saveDeckItems(manager, deck.id, items);
      // Checked after the changes: throwing rolls them back
      const count = await manager.countBy(DeckItemEntity, { deck_id: deck.id });
      if (count > MAX_DECK_ITEMS) {
        throw new BadRequestException(
          `A deck can have at most ${MAX_DECK_ITEMS} items, this update would make ${count}`,
        );
      }
      return this.load(manager, deck);
    });
  }

  /** Sets `is_public` of an own deck: `true` publishes it, `false` makes it private */
  setPublic(userId: number, id: number, isPublic: boolean): Promise<DeckDto> {
    return this.dataSource.transaction(async (manager) => {
      const deck = await findOwnDeck(manager, userId, id);
      deck.is_public = isPublic;
      await manager.save(deck);
      return toDeckDto(deck);
    });
  }

  /** Deletes the deck; its items are deleted by the database (`ON DELETE CASCADE`) */
  async delete(userId: number, id: number): Promise<void> {
    await this.dataSource.transaction(async (manager) => {
      await findOwnDeck(manager, userId, id);
      await manager.delete(DeckEntity, { id });
    });
  }

  private async load(manager: EntityManager, deck: DeckEntity): Promise<DeckFullDto> {
    const items = await manager.find(DeckItemEntity, {
      where: { deck_id: deck.id },
      order: { id: 'ASC' },
    });
    return toDeckFullDto(deck, items);
  }
}
