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
