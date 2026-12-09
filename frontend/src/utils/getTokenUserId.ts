import { getTokenPayload } from './getTokenPayload';

/**
 * User id (`sub`) from a JWT payload, or `null` if there is no valid token.
 * Not verified: only for UI decisions, the server checks the signature.
 */
export function getTokenUserId(token: string | null): number | null {
  return getTokenPayload(token)?.sub ?? null;
}
