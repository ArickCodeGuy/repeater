import { useEffect, useRef } from 'react';

/**
 * Focuses the first button inside the returned ref's element each time `isShown` turns true.
 * `KModal` mounts its content while hidden, so `autoFocus` alone never fires on open
 */
export function useFocusWhenShown<T extends HTMLElement>(isShown: boolean) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (isShown) ref.current?.querySelector('button')?.focus();
  }, [isShown]);
  return ref;
}
