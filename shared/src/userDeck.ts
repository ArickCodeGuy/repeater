import { DeckFullDto, DeckItem } from './deck.js';

/**
 * Parsed to JSON to be stored in localStorage
 */
export type UserDeck = {
  /** User given name. By default Deck['name'] */
  name: string;
  /** User given description. By default Deck['description'] */
  description: string;

  deck: DeckFullDto;
  /**
   * User should be able to add new items.
   * And remove old items.
   * Should not allow duplicates.
   */
  items: DeckItem['id'][];
  /** `deleted_items` can not be added to `items` */
  deleted_items: DeckItem['id'][];
  stats: {
    item_stats: {
      id: DeckItem['id'];
      /** Times visited */
      total_count: number;
      /** Counted as correct */
      success_count: number;
    }[];
  };
};
