import type { UserInfoDto } from '@repeater/shared';
import { useCallback, useEffect, useState } from 'react';
import { userController } from '../api/userController';
import { errorToMessage } from '../components/Alert/showAlert';
import { useAuthToken } from './useAuthToken';

export type UserInfoState =
  | { status: 'signedOut' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'loaded'; info: UserInfoDto };

/** The signed-in user's online decks and playlists. Fetched again on sign in and on `reload` */
export function useUserInfo(): UserInfoState & { reload: () => void } {
  const token = useAuthToken();
  const [state, setState] = useState<UserInfoState>({ status: 'signedOut' });
  /** Changing it fetches again */
  const [attempt, setAttempt] = useState(0);
  const reload = useCallback(() => setAttempt((n) => n + 1), []);

  useEffect(() => {
    if (!token) {
      setState({ status: 'signedOut' });
      return;
    }
    const controller = new AbortController();
    setState((prev) =>
      prev.status === 'loaded' ? prev : { status: 'loading' },
    );
    userController
      .getInfo(controller.signal)
      .then((info) => setState({ status: 'loaded', info }))
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          setState({ status: 'error', message: errorToMessage(err) });
        }
      });
    return () => controller.abort();
  }, [token, attempt]);

  return { ...state, reload };
}
