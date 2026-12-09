import { useEffect, useState } from 'react';

/**
 * Milliseconds since the component mounted: `elapsed` is updated every second while
 * `running`; `getElapsed()` is exact at the moment it's called
 */
export function useSessionTimer(running: boolean): {
  elapsed: number;
  getElapsed: () => number;
} {
  const [start] = useState(() => Date.now());
  const [now, setNow] = useState(start);

  useEffect(() => {
    if (!running) return;
    const tick = () => setNow(Date.now());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => {
      window.clearInterval(timer);
      tick(); // Stopped: freeze at the exact moment, not the last tick
    };
  }, [running]);

  return { elapsed: now - start, getElapsed: () => Date.now() - start };
}
