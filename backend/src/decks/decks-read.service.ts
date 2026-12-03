import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import type { DeckDto, DeckFullDto } from '@repeater/shared';
import { DataSource, In } from 'typeorm';
import { toDeckDto } from '../utils/to-deck-dto';
import { toDeckFullDto } from '../utils/to-deck-full-dto';
import { DeckEntity } from './deck.entity';
import { DeckItemEntity } from './deck-item.entity';

/** Public, read-only access to decks */
@Injectable()
export class DecksReadService {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  /** Deck with all items (ordered by id). `404` if it doesn't exist */
  async getFull(id: number): Promise<DeckFullDto> {
    const manager = this.dataSource.manager;
    const deck = await manager.findOneBy(DeckEntity, { id });
    if (!deck) throw new NotFoundException(`Deck ${id} not found`);

    const items = await manager.find(DeckItemEntity, {
      where: { deck_id: id },
      order: { id: 'ASC' },
    });
    return toDeckFullDto(deck, items);
  }

  /**
   * Decks with `ids`, in the order of `ids`, without items.
   * Missing ids are skipped; repeated ids are returned once.
   */
  async list(ids: number[]): Promise<DeckDto[]> {
    const uniqueIds = [...new Set(ids)];
    if (!uniqueIds.length) return [];

    const decks = await this.dataSource.manager.findBy(DeckEntity, { id: In(uniqueIds) });
    const byId = new Map(decks.map((deck) => [deck.id, deck]));
    return uniqueIds.flatMap((id) => {
      const deck = byId.get(id);
      return deck ? [toDeckDto(deck)] : [];
    });
  }
}
