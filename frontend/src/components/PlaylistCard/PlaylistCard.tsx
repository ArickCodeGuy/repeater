import { shuffleBySuccess } from '@repeater/shared';
import { useNavigate } from 'react-router-dom';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { savePlaylist } from '../../storage/playlistsStorage';
import { ListCard } from '../ListCard/ListCard';
import { showDeletePlaylistPopup } from '../Popup/showPopup';
import type { PlaylistCardProps } from './types';

/** Card click plays the playlist in its saved order */
export function PlaylistCard({ playlist }: PlaylistCardProps) {
  const navigate = useNavigate();
  const gameUrl = replaceRouteParams('GAME', { id: playlist.id });

  /** Least successful cards first, shuffled inside each success-rate bucket. Saved, then played */
  const shuffleAndPlay = () => {
    const shuffled = structuredClone(playlist);
    shuffleBySuccess(shuffled);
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
          onClick: () =>
            navigate(replaceRouteParams('PLAYLIST', { id: playlist.id })),
        },
        {
          label: 'Shuffle by hardness and play',
          icon: 'shuffle',
          onClick: shuffleAndPlay,
        },
        {
          label: 'Delete playlist',
          icon: 'trash',
          onClick: () => showDeletePlaylistPopup(playlist.id, playlist.name),
        },
      ]}
    />
  );
}
