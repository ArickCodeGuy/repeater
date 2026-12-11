import { gameController } from '../api/gameController';
import { errorToMessage, showErrorAlert } from '../components/Alert/showAlert';
import { findPlaylist } from '../storage/playlistsStorage';
import { downloadJson } from './downloadJson';
import { toFileName } from './toFileName';

/**
 * "Download as JSON" of a playlist card: the playlist as `PlaylistFullDto`, stats included.
 * `online`: the server's version, otherwise this browser's. Failures show an alert
 */
export async function downloadPlaylistJson(
  id: number,
  online: boolean,
): Promise<void> {
  try {
    const playlist = online
      ? (await gameController.get(id)).playlist
      : findPlaylist(id);
    if (!playlist) throw new Error('Playlist not found');
    downloadJson(`${toFileName(playlist.name, 'playlist')}.json`, playlist);
  } catch (err) {
    showErrorAlert({
      title: 'Could not download the playlist',
      content: err instanceof Error ? err.message : errorToMessage(err),
    });
  }
}
