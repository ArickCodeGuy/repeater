import type { PlaylistFullDto } from '@repeater/shared';
import { useEffect, useState } from 'react';
import {
  PLAYLISTS_CHANGED_EVENT,
  readPlaylists,
} from '../storage/playlistsStorage';

/** Saved playlists, re-read whenever they change in this tab or another one */
export function useStoredPlaylists(): PlaylistFullDto[] {
  const [playlists, setPlaylists] = useState(readPlaylists);

  useEffect(() => {
    const reread = () => setPlaylists(readPlaylists());
    window.addEventListener(PLAYLISTS_CHANGED_EVENT, reread);
    window.addEventListener('storage', reread); // Other tabs
    return () => {
      window.removeEventListener(PLAYLISTS_CHANGED_EVENT, reread);
      window.removeEventListener('storage', reread);
    };
  }, []);

  return playlists;
}
