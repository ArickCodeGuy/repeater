const TOKEN_STORAGE_KEY = 'repeater:token';

/** Stored JWT, for the initial `authStore` state. Use the store after that */
export function readToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null; // Storage is unavailable (e.g. blocked by the browser)
  }
}

/** Called by `store/auth.ts` whenever the token changes */
export function writeToken(token: string | null): void {
  try {
    if (token === null) localStorage.removeItem(TOKEN_STORAGE_KEY);
    else localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } catch {
    // Storage unavailable: the token lives only until the page is closed
  }
}
