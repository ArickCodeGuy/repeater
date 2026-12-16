import { readToken, writeToken } from '../api/tokenStorage';
import { createStore, useStore } from './createStore';

export type AuthStore = {
  /** JWT token, `null` when logged out. Mirrored to localStorage */
  token: string | null;
};

export const authStore = createStore<AuthStore>({ token: readToken() });

function setToken(token: string | null): void {
  authStore.set((state) => (state.token === token ? state : { token }));
  writeToken(token);
}

export function loggedIn(token: string): void {
  setToken(token);
}

export function loggedOut(): void {
  setToken(null);
}

export function useIsLoggedIn(): boolean {
  return useStore(authStore, (state) => state.token !== null);
}
