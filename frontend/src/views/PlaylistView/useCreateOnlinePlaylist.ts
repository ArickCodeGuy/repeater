import type { PlaylistCreateDto } from '@repeater/shared';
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

  /** Creates the playlist (saved to the user's online playlists), then opens the main page */
  const createOnline = async (playlist: PlaylistCreateDto) => {
    setCreating(true);
    try {
      await playlistController.create({
        ...playlist,
        name: playlist.name.trim(),
      });
      showSuccessAlert({ title: 'Playlist created online' });
      navigate(ROUTER_ROUTES.HOME);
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
