import {
  MAX_DECK_ITEMS,
  MAX_LOCAL_DECKS,
  MAX_USER_PLAYLISTS,
} from '@repeater/shared';

/** A save that would pass a limit of `@repeater/shared`'s `limits`. The message is for the user */
export class LimitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'LimitError';
  }
}

export const LOCAL_DECKS_LIMIT_MESSAGE = `You can keep at most ${MAX_LOCAL_DECKS} decks in this browser. Delete one first`;

export const DECK_ITEMS_LIMIT_MESSAGE = `A deck can have at most ${MAX_DECK_ITEMS} cards`;

export const PLAYLISTS_LIMIT_MESSAGE = `You can have at most ${MAX_USER_PLAYLISTS} playlists. Delete one first`;
