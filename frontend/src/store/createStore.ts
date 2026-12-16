import { useSyncExternalStore } from 'react';
import type { Store } from '../types';

/** Replaces Redux: `get` / `set` / `subscribe` for one value, read in components with `useStore` */
export function createStore<S>(initialState: S): Store<S> {
  let state = initialState;
  const listeners = new Set<() => void>();

  return {
    get: () => state,
    set(update) {
      const next = update(state);
      if (Object.is(next, state)) return;
      state = next;
      listeners.forEach((listener) => listener());
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

/** Re-renders when `select(state)` changes. `select` must return stored values, not new objects */
export function useStore<S, T>(store: Store<S>, select: (state: S) => T): T {
  return useSyncExternalStore(store.subscribe, () => select(store.get()));
}
