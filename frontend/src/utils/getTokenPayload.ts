/** Fields the backend puts in its JWT */
export type TokenPayload = { sub: number; username: string };

/**
 * Payload of a JWT, or `null` if there is no valid token.
 * Not verified: only for UI decisions, the server checks the signature.
 */
export function getTokenPayload(token: string | null): TokenPayload | null {
  const payload = token?.split('.')[1];
  if (!payload) return null;
  try {
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    // `atob` gives bytes as Latin-1: decode them as UTF-8 for non-ASCII usernames
    const bytes = Uint8Array.from(atob(base64), (ch) => ch.charCodeAt(0));
    const { sub, username } = JSON.parse(new TextDecoder().decode(bytes)) as {
      sub?: unknown;
      username?: unknown;
    };
    if (typeof sub !== 'number') return null;
    return { sub, username: typeof username === 'string' ? username : '' };
  } catch {
    return null;
  }
}
