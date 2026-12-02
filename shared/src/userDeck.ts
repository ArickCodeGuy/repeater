import { Deck, DeckFullDto, DeckItem } from './deck.js';

/**
 * Stored in localStorage as JSON string
 *
 * User picks a deck from which to draw cards (items)
 *
 * After that adds cards to it
 */
export type UserDeck = {
  /** Unique among the user's decks. Used in `/user-deck/:id` */
  id: number;
  /** User given name. By default Deck['name'] */
  name: string;
  /** User given description. By default Deck['description'] */
  description: string;

  deck_id: Deck['id'];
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

/**
 * Stored in localStorage as JSON string
 *
 * Downloaded decks + locally stored decks
 */
export type UserLocalDecks = DeckFullDto[];
