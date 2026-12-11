import type { PlaylistDto } from '@repeater/shared';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { downloadPlaylistJson } from '../../utils/downloadPlaylistJson';
import { getGameUrl } from '../../utils/getGameUrl';
import { getPlaylistUrl } from '../../utils/getPlaylistUrl';
import { ListCard } from '../ListCard/ListCard';
import '../ListCard/styles.scss';
import { DeleteOnlinePlaylistPopup } from './DeleteOnlinePlaylistPopup';

type OnlinePlaylistListProps = {
  playlists: PlaylistDto[];
  /** Called after a playlist is deleted */
  onChanged: () => void;
};

/**
 * The user's online playlists, with the same actions as local ones.
 * Card click plays the playlist shuffled randomly (the saved order stays); stats of the game are
 * saved on the server
 */
export function OnlinePlaylistList({
  playlists,
  onChanged,
}: OnlinePlaylistListProps) {
  const navigate = useNavigate();
  const [deleting, setDeleting] = useState<PlaylistDto | null>(null);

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
          to={getGameUrl(playlist.id, { online: true, shuffle: 'random' })}
          actions={[
            {
              label: 'View playlist',
              icon: 'eye',
              onClick: () =>
                navigate(getPlaylistUrl(playlist.id, { online: true })),
            },
            {
              // Least successful cards first, for this game only: the saved order stays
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
              label: 'Download as JSON',
              icon: 'file-arrow-down',
              onClick: () => void downloadPlaylistJson(playlist.id, true),
            },
            {
              label: 'Delete playlist',
              icon: 'trash',
              onClick: () => setDeleting(playlist),
            },
          ]}
        />
      ))}
      <DeleteOnlinePlaylistPopup
        playlist={deleting}
        close={() => setDeleting(null)}
        onDeleted={onChanged}
      />
    </div>
  );
}
