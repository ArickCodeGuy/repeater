import type { ReactNode } from 'react';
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
};

/** Top card: moves with the swipe, tinted red (left) or green (right) by its distance */
export function SwipeCard({ children, drag, leaving }: SwipeCardProps) {
  const progress = getSwipeProgress(drag, leaving);

  return (
    <div className="SwipeCard" style={getSwipeCardStyle(drag, leaving)}>
      {children}
      <div className="hint left" style={{ opacity: Math.max(0, -progress) }} />
      <div className="hint right" style={{ opacity: Math.max(0, progress) }} />
    </div>
  );
}
