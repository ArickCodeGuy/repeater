import { useNavigate } from 'react-router-dom';
import { getGameUrl, type ShuffleMode } from '../../utils/getGameUrl';

export type { ShuffleMode };

/**
 * Stores the form (`save`), then plays the playlist with its cards shuffled for that game only
 * (`?shuffle=` of the game page): the saved order doesn't change.
 * `random` — every order equally likely; `byHardness` — least successful cards first.
 * `online`: the playlist is on the server
 */
export function useShuffleAndPlay(
  playlistId: number,
  save: (options: { quiet: boolean }) => Promise<boolean>,
  online = false,
): (mode: ShuffleMode) => void {
  const navigate = useNavigate();

  return (mode) => {
    void save({ quiet: true }).then((saved) => {
      if (saved) navigate(getGameUrl(playlistId, { online, shuffle: mode }));
    });
  };
}
