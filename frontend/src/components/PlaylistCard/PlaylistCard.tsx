import { useNavigate } from 'react-router-dom';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { downloadPlaylistJson } from '../../utils/downloadPlaylistJson';
import { getGameUrl } from '../../utils/getGameUrl';
import { ListCard } from '../ListCard/ListCard';
import { showDeletePlaylistPopup } from '../Popup/showPopup';
import type { PlaylistCardProps } from './types';

/** Card click plays the playlist shuffled randomly (`?shuffle=1`); the saved order stays */
export function PlaylistCard({ playlist }: PlaylistCardProps) {
  const navigate = useNavigate();

  return (
    <ListCard
      title={playlist.name}
      description={playlist.description}
      to={getGameUrl(playlist.id, { shuffle: 'random' })}
      actions={[
        {
          label: 'View playlist',
          icon: 'eye',
          onClick: () =>
            navigate(replaceRouteParams('PLAYLIST', { id: playlist.id })),
        },
        {
          // Least successful cards first, for this game only: the saved order stays
          label: 'Shuffle by hardness and play',
          icon: 'shuffle',
          onClick: () =>
            navigate(getGameUrl(playlist.id, { shuffle: 'byHardness' })),
        },
        {
          label: 'Download as JSON',
          icon: 'file-arrow-down',
          onClick: () => void downloadPlaylistJson(playlist.id, false),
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
