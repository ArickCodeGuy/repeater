import type { DeckFullDto, LocalDecks } from '@repeater/shared';
import { localDecksMock } from '../mocks/localDecks';
import { readStorage } from '../utils/readStorage';
import { replaceById } from '../utils/replaceById';
import { writeStorage } from '../utils/writeStorage';

const LOCAL_DECKS_KEY = 'repeater:localDecks';

/** Downloaded + local decks. In dev, mocks are shown until something is saved */
export function readLocalDecks(): LocalDecks {
  const fallback = import.meta.env.DEV ? localDecksMock : [];
  return readStorage<LocalDecks>(LOCAL_DECKS_KEY, fallback, Array.isArray);
}

export function writeLocalDecks(decks: LocalDecks): boolean {
  return writeStorage(LOCAL_DECKS_KEY, decks);
}

export function findLocalDeck(id: string | number | undefined): DeckFullDto | undefined {
  return readLocalDecks().find((deck) => String(deck.id) === String(id));
}

/** Replaces the stored deck with the same `id` (or adds it). Returns the new list */
export function saveLocalDeck(deck: DeckFullDto): LocalDecks {
  const decks = replaceById(readLocalDecks(), deck);
  writeLocalDecks(decks);
  return decks;
}
