import type { Direction } from '../types';

/**
 * Direction of a swipe by its movement (`dx`, `dy` in px, screen coordinates: `y` grows down).
 * Uses the dominant axis. Returns `null` for movements shorter than `minDistance`.
 */
export function getSwipeDirection(
  dx: number,
  dy: number,
  minDistance = 50,
): Direction | null {
  if (Math.max(Math.abs(dx), Math.abs(dy)) < minDistance) return null;
  if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? 'right' : 'left';
  return dy > 0 ? 'down' : 'up';
}
