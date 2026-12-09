import { useEffect, useState } from 'react';
import { ApiError } from '../../api/ApiError';
import { gameController } from '../../api/gameController';
import { errorToMessage } from '../../components/Alert/showAlert';
import { findLocalDeck } from '../../storage/localDecksStorage';
import { findPlaylist } from '../../storage/playlistsStorage';
import type { GameSource } from './types';

export type GameSourceState =
  | { status: 'loading' }
  | { status: 'notFound' }
  | { status: 'error'; message: string }
  | { status: 'loaded'; source: GameSource };

/** Local playlist and its deck from this browser, or `notFound` */
function readLocal(id: string | undefined): GameSourceState {
  const playlist = findPlaylist(id);
  const deck = playlist && findLocalDeck(playlist.deck_id);
  return playlist && deck
    ? { status: 'loaded', source: { playlist, deck, online: false } }
    : { status: 'notFound' };
}

/** Playlist `id` to play with its deck: from this browser, or from the server when `online` */
export function useGameSource(
  id: string | undefined,
  online: boolean,
): GameSourceState {
  const [state, setState] = useState<GameSourceState>(() =>
    online ? { status: 'loading' } : readLocal(id),
  );

  useEffect(() => {
    if (!online) return;
    const playlistId = Number(id);
    if (!Number.isInteger(playlistId) || playlistId <= 0) {
      setState({ status: 'notFound' });
      return;
    }
    const controller = new AbortController();
    gameController
      .get(playlistId, controller.signal)
      .then((game) =>
        setState({ status: 'loaded', source: { ...game, online: true } }),
      )
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setState(
          err instanceof ApiError && err.status === 404
            ? { status: 'notFound' }
            : { status: 'error', message: errorToMessage(err) },
        );
      });
    return () => controller.abort();
  }, [id, online]);

  return state;
}
