import type { DeckFullDto, PlaylistFullDto } from '@repeater/shared';
import { gameController } from '../api/gameController';
import { errorToMessage, showErrorAlert } from '../components/Alert/showAlert';
import { findLocalDeck } from '../storage/localDecksStorage';
import { findPlaylist } from '../storage/playlistsStorage';
import { downloadJson } from './downloadJson';
import { playlistToFile } from './playlistToFile';
import { toFileName } from './toFileName';

const save = (playlist: PlaylistFullDto, deck: DeckFullDto) =>
  downloadJson(
    `${toFileName(playlist.name, 'playlist')}.json`,
    playlistToFile(playlist, deck),
  );

/**
 * "Download as JSON" of a playlist card: its cards as a deck file. `online`: fetched from the server
 * (stored order and cards), otherwise read from this browser. Failures show an alert
 */
export async function downloadPlaylistJson(
  id: number,
  online: boolean,
): Promise<void> {
  const title = 'Could not download the playlist';
  if (online) {
    try {
      const { playlist, deck } = await gameController.get(id);
      save(playlist, deck);
    } catch (err) {
      showErrorAlert({ title, content: errorToMessage(err) });
    }
    return;
  }
  const playlist = findPlaylist(id);
  const deck = playlist && findLocalDeck(playlist.deck_id);
  if (!playlist || !deck) {
    showErrorAlert({ title, content: 'Its deck is not in this browser' });
    return;
  }
  save(playlist, deck);
}
