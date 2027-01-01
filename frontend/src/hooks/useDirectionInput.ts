import { useEffect, useRef, type RefObject } from 'react';
import type { Direction, DragOffset } from '../types';
import { getSwipeDirection } from '../utils/getSwipeDirection';
import { keyToDirection } from '../utils/keyToDirection';

const isTyping = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));

const isPressable = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement &&
  target.closest('button, a, [role="button"]') !== null;

/**
 * Calls `onDirection` on wasd / arrow keys / Space (anywhere on the page)
 * and on swipes in 4 directions (touch, pen or mouse drag) inside `ref`.
 * Give the swipe area `touch-action: none`, otherwise the browser scrolls instead.
 *
 * `onDrag` follows a swipe while it happens: the offset on every pointer move,
 * then `null` when the pointer is released (before `onDirection`) or cancelled.
 */
export function useDirectionInput(
  ref: RefObject<HTMLElement | null>,
  onDirection: (direction: Direction) => void,
  onDrag?: (offset: DragOffset | null) => void,
): void {
  // Latest callbacks without re-subscribing listeners on every render
  const callback = useRef(onDirection);
  const dragCallback = useRef(onDrag);
  useEffect(() => {
    callback.current = onDirection;
    dragCallback.current = onDrag;
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target))
        return;
      // Space on a focused button or link presses it, as usual
      if (e.code === 'Space' && isPressable(e.target)) return;
      const direction = keyToDirection(e.code);
      if (!direction) return;
      e.preventDefault(); // arrows would scroll the page
      callback.current(direction);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let start: { id: number; x: number; y: number } | null = null;

    const onPointerDown = (e: PointerEvent) => {
      if (!e.isPrimary || e.button !== 0) return;
      start = { id: e.pointerId, x: e.clientX, y: e.clientY };
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!start || e.pointerId !== start.id) return;
      dragCallback.current?.({
        dx: e.clientX - start.x,
        dy: e.clientY - start.y,
      });
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!start || e.pointerId !== start.id) return;
      const direction = getSwipeDirection(
        e.clientX - start.x,
        e.clientY - start.y,
      );
      start = null;
      dragCallback.current?.(null);
      if (direction) callback.current(direction);
    };
    const onPointerCancel = () => {
      if (start) dragCallback.current?.(null);
      start = null;
    };

    element.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerCancel);
    return () => {
      element.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);
    };
  }, [ref]);
}
