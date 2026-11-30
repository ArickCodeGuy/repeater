/** Table `User` */
export type User = {
  id: number;
  username: string;
  password: string;
};

/** User as returned by the API (no password) */
export type UserDto = Pick<User, 'id' | 'username'>;

export type AuthResponse = {
  token: string;
};

/** Table `Deck` */
export type Deck = {
  id: number;
  name: string;
  description: string;

  /** Auto increment on each update or item update */
  version: number;

  /** Foreign key */
  user_id: number;
};

/** Table `DeckItem` */
export type DeckItem = {
  id: number;
  /** Stored as JSON string. Parsed as `DeckItemContent` */
  question: string;
  /** Stored as JSON string. Parsed as `DeckItemContent` */
  answer: string;

  /** Foreign key */
  deck_id: Deck['id'];
};

export type DeckDto = Pick<Deck, 'id' | 'name' | 'description' | 'version'>;

export type DeckItemDto = Pick<DeckItem, 'id' | 'question' | 'answer'>;

export type DeckFullDto = DeckDto & {
  items: DeckItemDto[];
};

/**
 * User should be able to put here: strings, links, image urls, ect...
 * Should probably be abstract class with implementations as classes
 * Should be serializable because we will need to store this in database as JSON strings
 */
export abstract class DeckItemContent {
  abstract type: string;

  abstract toString(): string;
}

export interface DeckItemContentStatic<
  T extends DeckItemContent = DeckItemContent,
> {
  readonly type: string;
  fromString(str: string): T;
}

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
