import type { PlaylistDto } from '@repeater/shared';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { userController } from '../../api/userController';
import { getGameUrl } from '../../utils/getGameUrl';
import {
  errorToMessage,
  showErrorAlert,
  showSuccessAlert,
} from '../Alert/showAlert';
import { ListCard } from '../ListCard/ListCard';
import '../ListCard/styles.scss';

type OnlinePlaylistListProps = {
  playlists: PlaylistDto[];
  /** Called after a playlist is removed from the account */
  onChanged: () => void;
};

/**
 * Playlists saved to the account. Card click plays the playlist in its saved order;
 * stats of the game are saved on the server
 */
export function OnlinePlaylistList({
  playlists,
  onChanged,
}: OnlinePlaylistListProps) {
  const navigate = useNavigate();
  const [busyId, setBusyId] = useState<number | null>(null);

  const remove = async (playlist: PlaylistDto) => {
    setBusyId(playlist.id);
    try {
      await userController.removePlaylist(playlist.id);
      showSuccessAlert({
        title: `"${playlist.name}" removed from your online playlists`,
      });
      onChanged();
    } catch (err) {
      showErrorAlert({
        title: 'Could not remove the playlist',
        content: errorToMessage(err),
      });
    } finally {
      setBusyId(null);
    }
  };

  if (!playlists.length) {
    return <p className="ListCard-empty">No online playlists yet</p>;
  }

  return (
    <div className="OnlinePlaylistList ListCard-grid">
      {playlists.map((playlist) => (
        <ListCard
          key={playlist.id}
          title={playlist.name}
          description={playlist.description}
          to={getGameUrl(playlist.id, { online: true })}
          actions={[
            {
              label: 'Shuffle by hardness and play',
              icon: 'shuffle',
              onClick: () =>
                navigate(
                  getGameUrl(playlist.id, {
                    online: true,
                    shuffle: 'byHardness',
                  }),
                ),
            },
            {
              label: 'Remove from online playlists',
              icon: 'trash',
              onClick: () => void remove(playlist),
              disabled: busyId === playlist.id,
            },
          ]}
        />
      ))}
    </div>
  );
}
