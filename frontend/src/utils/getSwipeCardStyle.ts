import type { CSSProperties } from 'react';
import type { DragOffset } from '../types';

/** How long a swiped card takes to fly off the screen, ms */
export const SWIPE_LEAVE_MS = 300;
/** Drag distance at which the hint is fully shown and the next card full size, px */
const FULL_DRAG = 150;

export type SwipeSide = 'left' | 'right';

/** -1..1: how far the card is pulled to the left (-) or right (+) */
export function getSwipeProgress(
  drag: DragOffset | null,
  leaving: SwipeSide | null,
): number {
  if (leaving) return leaving === 'right' ? 1 : -1;
  if (!drag) return 0;
  return Math.max(-1, Math.min(1, drag.dx / FULL_DRAG));
}

/**
 * Tinder-like position of the top card: follows the pointer and tilts while dragged,
 * flies off the screen when `leaving`, springs back to the center otherwise
 */
export function getSwipeCardStyle(
  drag: DragOffset | null,
  leaving: SwipeSide | null,
): CSSProperties {
  if (leaving) {
    const sign = leaving === 'right' ? 1 : -1;
    return {
      transform: `translate(${sign * 150}vw, -10vh) rotate(${sign * 30}deg)`,
      transition: `transform ${SWIPE_LEAVE_MS}ms ease-in`,
    };
  }
  if (drag) {
    // Vertical movement is damped: the card mostly slides sideways
    return {
      transform: `translate(${drag.dx}px, ${drag.dy * 0.25}px) rotate(${drag.dx * 0.06}deg)`,
      transition: 'none',
    };
  }
  return { transform: 'none', transition: 'transform 0.3s ease-out' };
}
