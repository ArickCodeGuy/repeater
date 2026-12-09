import { KButton, KTitle } from 'figmaclone-uikit';
import type { PopupContentProps } from '../../store/popup';
import { removeLocalDeck } from '../../storage/localDecksStorage';
import { readPlaylists } from '../../storage/playlistsStorage';
import { isLocalDeck } from '../../utils/isLocalDeck';
import { showSuccessAlert } from '../Alert/showAlert';
import { closePopup } from './showPopup';
import './DeletePlaylistPopup.scss';

/** Shown with `showDeleteDeckPopup()`. Deletes the deck from this browser on confirm */
export function DeleteDeckPopup({ id, name }: PopupContentProps['deleteDeck']) {
  const playlistCount = readPlaylists().filter((p) => p.deck_id === id).length;

  const confirm = () => {
    removeLocalDeck(id);
    closePopup();
    showSuccessAlert({ title: `Deck "${name}" deleted` });
  };

  return (
    <div className="DeletePlaylistPopup">
      <KTitle>Delete deck?</KTitle>
      <p>
        "{name}" will be deleted from this browser.{' '}
        {isLocalDeck({ id })
          ? "It was never published, so this can't be undone."
          : 'The published copy on the server stays.'}
      </p>
      {playlistCount > 0 && (
        <p>
          {playlistCount === 1
            ? '1 playlist uses'
            : `${playlistCount} playlists use`}{' '}
          it. Playlists stay, but can't be played until the deck is back.
        </p>
      )}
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
