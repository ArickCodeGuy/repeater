import { Deck, DeckItem } from './deck.js';
import { User } from './user.js';

/**
 * Stored in localStorage as JSON string
 *
 * User picks a deck from which to draw cards (items)
 *
 * After that adds cards to it
 */
export type PlaylistFullDto = Pick<
  Playlist,
  'id' | 'deck_id' | 'description' | 'name'
> & {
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
    /** Time of all finished games, ms */
    total_time: number;
    /** Finished games: the end card reached (answering the last card, or swiping up) */
    play_count: number;
  };
};

export type PlaylistDto = Pick<Playlist, 'id' | 'name' | 'description'>;

/** Table */
export type Playlist = {
  /** Unique among the user's playlists. Used in `/playlist/:id` */
  id: number;
  /** User given name. By default Deck['name'] */
  name: string;
  /** User given description. By default Deck['description'] */
  description: string;

  /** Foreign key */
  user_id: User['id'];

  /** Foreign key */
  deck_id: Deck['id'];

  items: DeckItem['id'][];
  deleted_items: DeckItem['id'][];

  /** JSON string of `PlaylistFullDto['stats']` */
  stats: string;
};

/**
 * Body of `POST /api/v1/playlist/create`. The deck must be public or the user's own;
 * `items` and `deleted_items` must be cards of that deck, without repeats or overlap
 */
export type PlaylistCreateDto = Pick<
  PlaylistFullDto,
  'name' | 'description' | 'deck_id' | 'items' | 'deleted_items'
>;

/**
 * Body of `POST /api/v1/playlist/update`: the whole playlist but its deck, stats included.
 * The playlist must be saved to the user's playlists; cards follow `PlaylistCreateDto`'s rules
 */
export type PlaylistUpdateDto = Omit<PlaylistFullDto, 'deck_id'>;

/** User stored playlist in localStorage (stats as an object, not a JSON string) */
export type LocalPlaylists = PlaylistFullDto[];
