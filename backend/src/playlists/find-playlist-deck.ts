import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { DeckFullDto } from '@repeater/shared';
import type { EntityManager } from 'typeorm';
import { canReadDeck } from '../decks/can-read-deck';
import { DeckEntity } from '../decks/deck.entity';
import { DeckItemEntity } from '../decks/deck-item.entity';
import { findDuplicate } from '../utils/find-duplicate';
import { toDeckFullDto } from '../utils/to-deck-full-dto';

/**
 * Deck `deckId` with all items (ordered by id), as user `userId` sees it.
 * `404` if it is missing or another user's private deck
 */
export async function findPlaylistDeck(
  manager: EntityManager,
  userId: number,
  deckId: number,
): Promise<DeckFullDto> {
  const deck = await manager.findOneBy(DeckEntity, { id: deckId });
  if (!deck || !canReadDeck(deck, userId)) {
    throw new NotFoundException(`Deck ${deckId} not found`);
  }
  const items = await manager.find(DeckItemEntity, {
    where: { deck_id: deckId },
    order: { id: 'ASC' },
  });
  return toDeckFullDto(deck, items);
}

/** `400` if a card of `items` / `deletedItems` is repeated, in both, or not in `deck` */
export function assertPlaylistCards(
  deck: DeckFullDto,
  items: number[],
  deletedItems: number[],
): void {
  const all = [...items, ...deletedItems];
  const repeated = findDuplicate(all);
  if (repeated !== undefined) {
    throw new BadRequestException(
      `Card ${repeated} is repeated, or both in items and deleted_items`,
    );
  }
  const deckIds = new Set(deck.items.map((item) => item.id));
  const foreign = all.find((id) => !deckIds.has(id));
  if (foreign !== undefined) {
    throw new BadRequestException(`Card ${foreign} is not in deck ${deck.id}`);
  }
}
