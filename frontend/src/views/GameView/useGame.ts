import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSessionTimer } from '../../hooks/useSessionTimer';
import { ROUTER_ROUTES } from '../../router/constants';
import { readLocalDecks } from '../../storage/localDecksStorage';
import { findPlaylist } from '../../storage/playlistsStorage';
import { createGameState } from '../../utils/createGameState';
import { saveGameStats } from '../../utils/saveGameStats';
import type { GameState } from './types';

/** State of `GameView`: the current card, its side, answers, and moves between cards */
export function useGame(playlistId: string | undefined) {
  const navigate = useNavigate();
  // Played in the saved order. "Shuffle and play" on the main page reorders it first.
  // `null`: playlist or deck not found, only the end card is shown
  const [game, setGame] = useState<GameState | null>(() =>
    createGameState(findPlaylist(playlistId), readLocalDecks()),
  );
  const [showAnswer, setShowAnswer] = useState(false);

  const ids = game?.playlist.items ?? [];
  const index = game?.current_idx ?? 0;
  const itemAt = (i: number) =>
    game?.deck.items.find((item) => item.id === ids.at(i));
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
    if (!game || !item) return;
    const answers = new Map(game.answers).set(item.id, correct);
    const next = { ...game, current_idx: index + 1, answers };
    show(next);
    if (next.current_idx >= ids.length) saveGameStats(next, getElapsed());
  };

  /**
   * Ends the game early: the end card, with stats saved for the answered cards.
   * The main page from the end card, or if no card was answered yet
   */
  const up = () => {
    if (!game || isEnd || game.answers.size === 0) {
      navigate(ROUTER_ROUTES.HOME);
      return;
    }
    const next = { ...game, current_idx: ids.length };
    show(next);
    saveGameStats(next, getElapsed());
  };

  const flip = () => setShowAnswer((shown) => !shown);

  /** Moving between cards records no answer. Not past the last card: the end card saves stats */
  const canPrevious = !isEnd && index > 0;
  const canNext = !isEnd && index < ids.length - 1;
  const previous = () => {
    if (game && canPrevious) show({ ...game, current_idx: index - 1 });
  };
  const next = () => {
    if (game && canNext) show({ ...game, current_idx: index + 1 });
  };

  return {
    game,
    elapsed,
    index,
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
