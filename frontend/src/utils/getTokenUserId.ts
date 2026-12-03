/**
 * User id (`sub`) from a JWT payload, or `null` if there is no valid token.
 * Not verified: only for UI decisions, the server checks the signature.
 */
export function getTokenUserId(token: string | null): number | null {
  const payload = token?.split('.')[1];
  if (!payload) return null;
  try {
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const { sub } = JSON.parse(atob(base64)) as { sub?: unknown };
    return typeof sub === 'number' ? sub : null;
  } catch {
    return null;
  }
}
