import { authStore } from '../store/auth';
import { useStore } from '../store/createStore';

/** Current JWT token, `null` when logged out */
export function useAuthToken(): string | null {
  return useStore(authStore, (state) => state.token);
}
