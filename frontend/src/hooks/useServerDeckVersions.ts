import type { DeckDto } from '@repeater/shared';
import { useEffect, useState } from 'react';
import { deckController } from '../api/deckController';
import { isLocalDeck } from '../utils/isLocalDeck';

/**
 * Latest `version` on the server for each non-local deck in `decks`, by deck id.
 * Empty while loading, offline, or if the request fails (then no updates are offered).
 */
export function useServerDeckVersions(decks: Pick<DeckDto, 'id'>[]): Map<number, number> {
  const [versions, setVersions] = useState(() => new Map<number, number>());
  // A string, so the request is repeated only when the set of ids changes
  const idsKey = decks.filter((deck) => !isLocalDeck(deck)).map((deck) => deck.id).join(',');

  useEffect(() => {
    const ids = idsKey ? idsKey.split(',').map(Number) : [];
    const controller = new AbortController();

    deckController
      .getList(ids, controller.signal)
      .then((serverDecks) => setVersions(new Map(serverDecks.map((d) => [d.id, d.version]))))
      .catch((err: unknown) => {
        if (!controller.signal.aborted) console.warn('Could not check deck updates', err);
      });

    return () => controller.abort();
  }, [idsKey]);

  return versions;
}
