import { getTokenPayload } from '../utils/getTokenPayload';
import { useAuthToken } from './useAuthToken';

/** Username of the signed in user, `null` when logged out */
export function useCurrentUserName(): string | null {
  return getTokenPayload(useAuthToken())?.username ?? null;
}
