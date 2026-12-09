import { Deck, DeckFullDto } from './deck.js';
import { User } from './user.js';

/** Table */
export type UserDeck = {
  user_id: User['id'];
  deck_id: Deck['id'];
};

/** User decks stored in localStorage */
export type LocalDecks = DeckFullDto[];
