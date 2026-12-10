import type { ReactNode } from 'react';
import { useDoubleTap } from '../../hooks/useDoubleTap';
import type { DragOffset } from '../../types';
import {
  getSwipeCardStyle,
  getSwipeProgress,
  type SwipeSide,
} from '../../utils/getSwipeCardStyle';

type SwipeCardProps = {
  children: ReactNode;
  drag: DragOffset | null;
  leaving: SwipeSide | null;
  /** Double click or double tap on the card */
  onDoubleTap?: () => void;
};

/**
 * Top card: moves with the swipe, tinted red (left) or green (right) by its distance.
 * Double click / tap calls `onDoubleTap`
 */
export function SwipeCard({
  children,
  drag,
  leaving,
  onDoubleTap = () => {},
}: SwipeCardProps) {
  const progress = getSwipeProgress(drag, leaving);
  const doubleTap = useDoubleTap(onDoubleTap);

  return (
    <div
      className="SwipeCard"
      style={getSwipeCardStyle(drag, leaving)}
      {...doubleTap}
    >
      {children}
      <div className="hint left" style={{ opacity: Math.max(0, -progress) }} />
      <div className="hint right" style={{ opacity: Math.max(0, progress) }} />
    </div>
  );
}
