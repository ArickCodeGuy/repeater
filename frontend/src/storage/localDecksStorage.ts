import {
  MAX_LOCAL_DECKS,
  type DeckFullDto,
  type LocalDecks,
} from '@repeater/shared';
import { localDecksMock } from '../mocks/localDecks';
import { getNextLocalDeckId } from '../utils/getNextLocalDeckId';
import { readStorage } from '../utils/readStorage';
import { putFirst } from '../utils/putFirst';
import { writeStorage } from '../utils/writeStorage';
import { LimitError, LOCAL_DECKS_LIMIT_MESSAGE } from './LimitError';

const LOCAL_DECKS_KEY = 'repeater:localDecks';

/** Fired on `window` after local decks are written. See `useStoredDecks` */
export const LOCAL_DECKS_CHANGED_EVENT = 'repeater:local-decks-changed';

/** Downloaded + local decks. In dev, mocks are shown until something is saved */
export function readLocalDecks(): LocalDecks {
  const fallback = import.meta.env.DEV ? localDecksMock : [];
  return readStorage<LocalDecks>(LOCAL_DECKS_KEY, fallback, Array.isArray);
}

/** Whether one more local deck fits (`MAX_LOCAL_DECKS`) */
export function canAddLocalDeck(decks = readLocalDecks()): boolean {
  return decks.length < MAX_LOCAL_DECKS;
}

/** Throws `LimitError` if `next` has more decks than allowed and more than `prev` */
function assertDecksLimit(prev: LocalDecks, next: LocalDecks): void {
  if (next.length > MAX_LOCAL_DECKS && next.length > prev.length) {
    throw new LimitError(LOCAL_DECKS_LIMIT_MESSAGE);
  }
}

export function writeLocalDecks(decks: LocalDecks): boolean {
  const written = writeStorage(LOCAL_DECKS_KEY, decks);
  window.dispatchEvent(new Event(LOCAL_DECKS_CHANGED_EVENT));
  return written;
}

/** Deletes local deck `id`. Playlists of the deck are kept */
export function removeLocalDeck(id: number): boolean {
  return writeLocalDecks(readLocalDecks().filter((deck) => deck.id !== id));
}

export function findLocalDeck(
  id: string | number | undefined,
): DeckFullDto | undefined {
  return readLocalDecks().find((deck) => String(deck.id) === String(id));
}

/**
 * Saves a new local deck under the next free negative id, first in the list.
 * Throws `LimitError` if there are `MAX_LOCAL_DECKS` already
 */
export function addLocalDeck(
  name: string,
  description: string,
  items: DeckFullDto['items'] = [],
): DeckFullDto {
  const decks = readLocalDecks();
  if (!canAddLocalDeck(decks)) throw new LimitError(LOCAL_DECKS_LIMIT_MESSAGE);
  const deck: DeckFullDto = {
    id: getNextLocalDeckId(decks),
    name,
    description,
    is_public: false,
    user_id: null,
    items,
  };
  writeLocalDecks([deck, ...decks]);
  return deck;
}

/**
 * Replaces the stored deck `oldId` with `deck`, moved first in the list
 * (e.g. a published local deck got a server id)
 */
export function replaceLocalDeck(oldId: number, deck: DeckFullDto): void {
  const decks = readLocalDecks();
  const next = putFirst(
    decks.filter((d) => d.id !== oldId),
    deck,
  );
  assertDecksLimit(decks, next);
  writeLocalDecks(next);
}

/** Saves `deck` first in the list, replacing the one with the same `id`. Returns the new list */
export function saveLocalDeck(deck: DeckFullDto): LocalDecks {
  const prev = readLocalDecks();
  const decks = putFirst(prev, deck);
  assertDecksLimit(prev, decks);
  writeLocalDecks(decks);
  return decks;
}
