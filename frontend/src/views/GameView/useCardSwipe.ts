import { useEffect, useRef, useState } from 'react';
import type { DragOffset } from '../../types';
import { SWIPE_LEAVE_MS, type SwipeSide } from '../../utils/getSwipeCardStyle';

/** Drag offset and fly-out state of the top card in `GameView` */
export function useCardSwipe() {
  const [drag, setDrag] = useState<DragOffset | null>(null);
  const [leaving, setLeaving] = useState<SwipeSide | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  /** Flies the card off to `side`, then calls `done` (which shows the next card) */
  const leave = (side: SwipeSide, done: () => void) => {
    setLeaving(side);
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    timer.current = window.setTimeout(
      () => {
        setLeaving(null);
        done();
      },
      reduceMotion ? 0 : SWIPE_LEAVE_MS,
    );
  };

  return { drag, setDrag, leaving, leave };
}
