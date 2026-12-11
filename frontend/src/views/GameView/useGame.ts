import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSessionTimer } from '../../hooks/useSessionTimer';
import { getSectionRoute } from '../../utils/getSectionRoute';
import { createGameState } from '../../utils/createGameState';
import type { ShuffleMode } from '../../utils/getGameUrl';
import type { GameSource, GameState } from './types';
import { useSaveGameStats } from './useSaveGameStats';

/**
 * State of `GameView`: the current card, its side, answers, and moves between cards.
 * Played in the saved order, or reordered for this game by `shuffleMode`
 */
export function useGame(source: GameSource, shuffleMode: ShuffleMode | null) {
  const navigate = useNavigate();
  const [game, setGame] = useState<GameState>(() =>
    createGameState(source.playlist, source.deck, shuffleMode),
  );
  const stats = useSaveGameStats(source);
  const [showAnswer, setShowAnswer] = useState(false);

  const ids = game.playlist.items;
  const index = game.current_idx;
  const itemAt = (i: number) =>
    game.deck.items.find((item) => item.id === ids.at(i));
  const item = itemAt(index);
  /** After the last card: the end card with the game's result */
  const isEnd = item === undefined;
  /** Session time, runs until the end card */
  const { elapsed, getElapsed } = useSessionTimer(!isEnd);

  const show = (next: GameState) => {
    setGame(next);
    setShowAnswer(false);
  };

  /** Records the answer to the current card and shows the next one. Saves stats after the last */
  const answer = (correct: boolean) => {
    if (!item) return;
    const answers = new Map(game.answers).set(item.id, correct);
    const next = { ...game, current_idx: index + 1, answers };
    show(next);
    if (next.current_idx >= ids.length) stats.save(next, getElapsed());
  };

  /**
   * Ends the game early: the end card, with stats saved for the answered cards.
   * The playlists page (`/offline` or `/online`) from the end card, or if no card was answered yet
   */
  const up = () => {
    if (isEnd || game.answers.size === 0) {
      navigate(getSectionRoute(source.online));
      return;
    }
    const next = { ...game, current_idx: ids.length };
    show(next);
    stats.save(next, getElapsed());
  };

  const flip = () => setShowAnswer((shown) => !shown);

  /** Moving between cards records no answer. Not past the last card: the end card saves stats */
  const canPrevious = !isEnd && index > 0;
  const canNext = !isEnd && index < ids.length - 1;
  const previous = () => {
    if (canPrevious) show({ ...game, current_idx: index - 1 });
  };
  const next = () => {
    if (canNext) show({ ...game, current_idx: index + 1 });
  };

  return {
    game,
    online: source.online,
    statsStatus: stats.status,
    elapsed,
    index,
    /** Playable cards of the playlist */
    total: ids.length,
    item,
    itemAt,
    isEnd,
    showAnswer,
    answer,
    up,
    flip,
    canPrevious,
    canNext,
    previous,
    next,
  };
}
