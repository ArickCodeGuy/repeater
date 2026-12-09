import { shuffle, shuffleBySuccess } from '@repeater/shared';
import { useNavigate } from 'react-router-dom';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { findPlaylist, savePlaylist } from '../../storage/playlistsStorage';

/** How "Shuffle … and play" orders the cards */
export type ShuffleMode = 'random' | 'byHardness';

/**
 * Stores the form (`save`), shuffles the stored playlist and plays it:
 * `random` — every order equally likely; `byHardness` — least successful cards first
 */
export function useShuffleAndPlay(
  playlistId: number,
  save: (options: { quiet: boolean }) => boolean,
): (mode: ShuffleMode) => void {
  const navigate = useNavigate();

  return (mode) => {
    if (!save({ quiet: true })) return;
    const stored = findPlaylist(playlistId);
    if (!stored) return;
    const shuffled = structuredClone(stored);
    if (mode === 'random') shuffle(shuffled.items);
    else shuffleBySuccess(shuffled);
    savePlaylist(shuffled);
    navigate(replaceRouteParams('GAME', { id: playlistId }));
  };
}
