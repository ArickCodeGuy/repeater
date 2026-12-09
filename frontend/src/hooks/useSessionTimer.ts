import { useEffect, useState } from 'react';

/** Milliseconds since the component mounted, updated every second while `running` */
export function useSessionTimer(running: boolean): number {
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

  return now - start;
}
