import { useEffect, useRef } from 'react';

/** Marks the extra history entry that catches Back */
const GUARD_KEY = 'repeaterBackGuard';
/** Guards mounted right now: StrictMode remounts at once, which must not drop the entry */
let activeGuards = 0;

const isGuard = (state: unknown) =>
  typeof state === 'object' && state !== null && GUARD_KEY in state;

const pushGuard = () =>
  window.history.pushState({ ...window.history.state, [GUARD_KEY]: true }, '');

/**
 * While `active`, the browser's Back button (or back gesture) calls `onBack` instead of
 * leaving the page: an extra history entry with the same URL catches it and is put back.
 * `leave()` then goes back for real, to the page before this one
 */
export function useBackButtonGuard(active: boolean, onBack: () => void) {
  const onBackRef = useRef(onBack);
  const leavingRef = useRef(false);
  useEffect(() => {
    onBackRef.current = onBack;
  });

  useEffect(() => {
    if (!active) return;
    activeGuards += 1;
    if (!isGuard(window.history.state)) pushGuard();

    const onPopState = (event: PopStateEvent) => {
      // Still on a guard entry, or leaving on purpose
      if (isGuard(event.state) || leavingRef.current) return;
      pushGuard();
      onBackRef.current();
    };
    window.addEventListener('popstate', onPopState);

    return () => {
      window.removeEventListener('popstate', onPopState);
      activeGuards -= 1;
      // Drops the extra entry once nothing guards any more (not on a StrictMode remount)
      setTimeout(() => {
        if (activeGuards === 0 && isGuard(window.history.state))
          window.history.back();
      });
    };
  }, [active]);

  /** Back past the extra entry and this page's own one */
  const leave = () => {
    leavingRef.current = true;
    window.history.go(-2);
  };

  return { leave };
}
