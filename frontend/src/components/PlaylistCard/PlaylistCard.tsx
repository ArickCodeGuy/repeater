import { shuffleByHardness } from '@repeater/shared';
import { useNavigate } from 'react-router-dom';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { savePlaylist } from '../../storage/playlistsStorage';
import { ListCard } from '../ListCard/ListCard';
import type { PlaylistCardProps } from './types';

/** Card click plays the playlist in its saved order */
export function PlaylistCard({ playlist }: PlaylistCardProps) {
  const navigate = useNavigate();
  const gameUrl = replaceRouteParams('GAME', { id: playlist.id });

  /** Hardest cards first, shuffled inside each hardness bucket. Saved, then played */
  const shuffleAndPlay = () => {
    const shuffled = structuredClone(playlist);
    shuffleByHardness(shuffled);
    savePlaylist(shuffled);
    navigate(gameUrl);
  };

  return (
    <ListCard
      title={playlist.name}
      description={playlist.description}
      to={gameUrl}
      actions={[
        {
          label: 'View playlist',
          icon: 'eye',
          onClick: () => navigate(replaceRouteParams('PLAYLIST', { id: playlist.id })),
        },
        { label: 'Shuffle and play', icon: 'shuffle', onClick: shuffleAndPlay },
      ]}
    />
  );
}
