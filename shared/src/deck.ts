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
  /** Owner. `null` for local decks that were never published */
  user_id: Deck['user_id'] | null;
  items: DeckItemDto[];
};

/**
 * For updating and creating new items
 * id === -1 means we need to create item
 */
export type DeckUpdateDto = Pick<Deck, 'id' | 'name' | 'description'> & {
  items?: Pick<DeckItem, 'id' | 'question' | 'answer'>[];
  delete_items?: DeckItem['id'][];
};

/** `DeckItem['id']` in `DeckUpdateDto['items']` that means "create this item" */
export const NEW_DECK_ITEM_ID = -1;

/** Body of `POST /api/v1/deck/create`. Every item must have `id === NEW_DECK_ITEM_ID` */
export type DeckCreateDto = Omit<DeckUpdateDto, 'id' | 'delete_items'>;
