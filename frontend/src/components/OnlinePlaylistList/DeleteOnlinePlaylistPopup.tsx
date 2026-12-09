import type { PlaylistDto } from '@repeater/shared';
import { KButton, KModal, KTitle } from 'figmaclone-uikit';
import { useState } from 'react';
import { playlistController } from '../../api/playlistController';
import {
  errorToMessage,
  showErrorAlert,
  showSuccessAlert,
} from '../Alert/showAlert';
import './DeleteOnlinePlaylistPopup.scss';

type DeleteOnlinePlaylistPopupProps = {
  /** Playlist to delete; `null` hides the popup */
  playlist: PlaylistDto | null;
  close: () => void;
  /** Called after the playlist is deleted */
  onDeleted: () => void;
};

/** Confirms deleting an online playlist from the server */
export function DeleteOnlinePlaylistPopup({
  playlist,
  close,
  onDeleted,
}: DeleteOnlinePlaylistPopupProps) {
  const [deleting, setDeleting] = useState(false);

  const confirm = async () => {
    if (!playlist) return;
    setDeleting(true);
    try {
      await playlistController.remove(playlist.id);
      showSuccessAlert({ title: `Playlist "${playlist.name}" deleted` });
      close();
      onDeleted();
    } catch (err) {
      showErrorAlert({
        title: 'Could not delete the playlist',
        content: errorToMessage(err),
      });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <KModal
      className="DeleteOnlinePlaylistPopup"
      isShown={playlist !== null}
      close={close}
    >
      <KTitle>Delete playlist?</KTitle>
      <p>
        "{playlist?.name}" and its practice stats will be deleted from the
        server. This can't be undone. The deck stays.
      </p>
      <div className="actions">
        <KButton presetStyle="SECONDARY" onClick={close}>
          Cancel
        </KButton>
        <KButton
          iconLeft="trash"
          disabled={deleting}
          onClick={() => void confirm()}
        >
          Delete
        </KButton>
      </div>
    </KModal>
  );
}
