import { getTokenUserId } from '../utils/getTokenUserId';
import { useAuthToken } from './useAuthToken';

/** Id of the signed in user, `null` when logged out */
export function useCurrentUserId(): number | null {
  return getTokenUserId(useAuthToken());
}
