import type { DeckFullDto } from '@repeater/shared';
import { useEffect, useState } from 'react';
import { deckController } from '../api/deckController';
import { ApiError } from '../api/ApiError';
import { errorToMessage } from '../components/Alert/showAlert';
import { useAuthToken } from './useAuthToken';

export type ServerDeckState =
  | { status: 'loading' }
  | { status: 'notFound' }
  | { status: 'error'; message: string }
  | { status: 'loaded'; deck: DeckFullDto };

/**
 * Deck `id` from the server. The server returns public decks and the user's own private ones;
 * other private decks are `notFound`. Fetched again on sign in or sign out
 */
export function useServerDeck(id: number): ServerDeckState {
  const token = useAuthToken();
  const [state, setState] = useState<ServerDeckState>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading' });
    deckController
      .getFull(id, controller.signal)
      .then((deck) => setState({ status: 'loaded', deck }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setState(
          err instanceof ApiError && err.status === 404
            ? { status: 'notFound' }
            : { status: 'error', message: errorToMessage(err) },
        );
      });
    return () => controller.abort();
  }, [id, token]);

  return state;
}
