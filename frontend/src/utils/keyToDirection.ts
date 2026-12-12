import type { Direction } from '../types';

/**
 * Uses `KeyboardEvent.code` (physical key), so wasd works with any layout,
 * e.g. `W` is still `up` when the Russian layout types `ц`.
 * Space flips the card, like down.
 */
const CODE_TO_DIRECTION: Record<string, Direction> = {
  KeyW: 'up',
  ArrowUp: 'up',
  KeyS: 'down',
  ArrowDown: 'down',
  Space: 'down',
  KeyA: 'left',
  ArrowLeft: 'left',
  KeyD: 'right',
  ArrowRight: 'right',
};

export function keyToDirection(code: string): Direction | null {
  return CODE_TO_DIRECTION[code] ?? null;
}
