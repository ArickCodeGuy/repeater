import { KButton, KTitle } from 'figmaclone-uikit';
import type { PopupContentProps } from '../../store/popup';
import { removePlaylist } from '../../storage/playlistsStorage';
import { showSuccessAlert } from '../Alert/showAlert';
import { closePopup } from './showPopup';
import './DeletePlaylistPopup.scss';

/** Shown with `showDeletePlaylistPopup()`. Deletes the playlist on confirm */
export function DeletePlaylistPopup({
  id,
  name,
}: PopupContentProps['deletePlaylist']) {
  const confirm = () => {
    removePlaylist(id);
    closePopup();
    showSuccessAlert({ title: `Playlist "${name}" deleted` });
  };

  return (
    <div className="DeletePlaylistPopup">
      <KTitle>Delete playlist?</KTitle>
      <p>
        "{name}" and its practice stats will be deleted. This can't be undone.
        The deck stays.
      </p>
      <div className="actions">
        <KButton presetStyle="SECONDARY" autoFocus onClick={closePopup}>
          Cancel
        </KButton>
        <KButton iconLeft="trash" onClick={confirm}>
          Delete
        </KButton>
      </div>
    </div>
  );
}
