import { DeckFullDto, DeckItem } from './deck.js';

/**
 * THIS IS STORED ON CLIENT SIDE
 */
export type UserDeck = {
  deck: DeckFullDto;
  /**
   * User should be able to add new items.
   * And remove old items.
   * Should not allow duplicates.
   */
  items: DeckItem['id'][];
  /** `deleted_items` can not be added to `items` */
  deleted_items: DeckItem['id'][];
};
