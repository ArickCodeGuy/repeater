import { useRef, type PointerEvent } from 'react';

/** Longest pause between the two taps, ms */
const DOUBLE_TAP_MS = 350;
/** Farthest a tap may move, px: more is a swipe */
const TAP_SLOP_PX = 10;

/**
 * Pointer handlers that call `onDoubleTap` on two quick taps or clicks in place.
 * Works for touch too, where `dblclick` isn't fired everywhere (iOS Safari)
 */
export function useDoubleTap(onDoubleTap: () => void) {
  const down = useRef<{ x: number; y: number } | null>(null);
  const lastTap = useRef(0);

  const onPointerDown = (e: PointerEvent) => {
    if (e.isPrimary && e.button === 0)
      down.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerUp = (e: PointerEvent) => {
    const start = down.current;
    down.current = null;
    if (!start || !e.isPrimary) return;
    const moved = Math.hypot(e.clientX - start.x, e.clientY - start.y);
    if (moved > TAP_SLOP_PX) {
      lastTap.current = 0;
      return;
    }
    if (e.timeStamp - lastTap.current <= DOUBLE_TAP_MS) {
      lastTap.current = 0;
      onDoubleTap();
    } else {
      lastTap.current = e.timeStamp;
    }
  };

  return { onPointerDown, onPointerUp };
}
