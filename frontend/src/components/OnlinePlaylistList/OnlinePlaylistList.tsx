import type { Playlist } from '@repeater/shared';
import { useState } from 'react';
import { userController } from '../../api/userController';
import { pluralizeCards } from '../../utils/pluralizeCards';
import {
  errorToMessage,
  showErrorAlert,
  showSuccessAlert,
} from '../Alert/showAlert';
import { ListCard } from '../ListCard/ListCard';
import '../ListCard/styles.scss';

type OnlinePlaylistListProps = {
  playlists: Playlist[];
  /** Called after a playlist is removed from the account */
  onChanged: () => void;
};

/** Playlists saved to the account. They can't be played from here yet */
export function OnlinePlaylistList({
  playlists,
  onChanged,
}: OnlinePlaylistListProps) {
  const [busyId, setBusyId] = useState<number | null>(null);

  const remove = async (playlist: Playlist) => {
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
          description={[
            pluralizeCards(playlist.items.length),
            playlist.description,
          ]
            .filter(Boolean)
            .join(' · ')}
          actions={[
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
