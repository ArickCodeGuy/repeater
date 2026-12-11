import type { PlaylistCreateDto, PlaylistFullDto } from '@repeater/shared';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { playlistController } from '../../api/playlistController';
import {
  errorToMessage,
  showErrorAlert,
  showSuccessAlert,
} from '../../components/Alert/showAlert';
import { ROUTER_ROUTES } from '../../router/constants';

/** "Create online" of the create page: the playlist goes to the server, not to this browser */
export function useCreateOnlinePlaylist() {
  const navigate = useNavigate();
  const [creating, setCreating] = useState(false);

  /**
   * Creates the playlist (saved to the user's online playlists), then opens `/online`.
   * `stats` (a playlist file's) are stored right after: a new playlist starts without any
   */
  const createOnline = async (
    playlist: PlaylistCreateDto,
    stats?: PlaylistFullDto['stats'],
  ) => {
    setCreating(true);
    try {
      const created = await playlistController.create({
        ...playlist,
        name: playlist.name.trim(),
      });
      if (stats && (stats.play_count > 0 || stats.item_stats.length > 0)) {
        const { id, name, description, items, deleted_items } = created;
        await playlistController.update({
          id,
          name,
          description,
          items,
          deleted_items,
          stats,
        });
      }
      showSuccessAlert({ title: 'Playlist created online' });
      navigate(ROUTER_ROUTES.ONLINE);
    } catch (err) {
      showErrorAlert({
        title: 'Could not create the playlist online',
        content: errorToMessage(err),
      });
    } finally {
      setCreating(false);
    }
  };

  return { createOnline, creating };
}
