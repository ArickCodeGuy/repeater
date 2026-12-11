import { MAX_USER_PLAYLISTS, type UserInfoDto } from '@repeater/shared';
import type { KTitleProps } from 'react-uikit';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { showErrorAlert } from '../../components/Alert/showAlert';
import { showLoginPopup } from '../../components/Popup/showPopup';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { findLocalDeck } from '../../storage/localDecksStorage';
import { PLAYLISTS_LIMIT_MESSAGE } from '../../storage/LimitError';
import { canAddPlaylist } from '../../storage/playlistsStorage';
import { selectIsLoggedIn } from '../../store/auth';
import { getCreatePlaylistUrl } from '../../utils/getCreatePlaylistUrl';
import { NEW_ID } from '../../utils/newId';
import { parsePlaylistFile } from '../../utils/parsePlaylistFile';
import { pickFile } from '../../utils/pickFile';
import type { PlaylistCreateRouteState } from '../PlaylistView/types';

type TitleAction = NonNullable<KTitleProps['actions']>[number];

/** Larger files are refused before reading */
const MAX_FILE_BYTES = 10 * 1024 * 1024;

/**
 * "New playlist" (asks for a deck) and "Create from JSON" (a file from "Download as JSON")
 * of the playlist titles. Local ones create in this browser; online ones on the server
 */
export function usePlaylistTitleActions(info: UserInfoDto | null): {
  local: TitleAction[];
  online: TitleAction[];
} {
  const navigate = useNavigate();
  const isLoggedIn = useSelector(selectIsLoggedIn);

  /** Runs `action` if allowed: local playlist limit, or signed in and below the online limit */
  const guard = (online: boolean, action: () => void) => () => {
    if (!online) {
      if (canAddPlaylist()) action();
      else
        showErrorAlert({
          title: 'Playlist limit reached',
          content: PLAYLISTS_LIMIT_MESSAGE,
        });
    } else if (!isLoggedIn) showLoginPopup();
    else if (info && info.playlists.length >= MAX_USER_PLAYLISTS) {
      showErrorAlert({
        title: 'Online playlist limit reached',
        content: `You can have at most ${MAX_USER_PLAYLISTS} online playlists. Delete one first`,
      });
    } else action();
  };

  /** Opens the create page of the file's deck, filled from the file */
  const createFromFile = async (online: boolean) => {
    const file = await pickFile('.json,application/json');
    if (!file) return;
    try {
      if (file.size > MAX_FILE_BYTES)
        throw new Error('The file is larger than 10 MB');
      const draft = parsePlaylistFile(await file.text());
      // Online decks are checked by the create page, which fetches the deck
      if (!online && !findLocalDeck(draft.deck_id)) {
        throw new Error(
          `Its deck (#${draft.deck_id}) is not in this browser. Create the deck first`,
        );
      }
      const state: PlaylistCreateRouteState = { draft };
      navigate(getCreatePlaylistUrl(draft.deck_id, { online }), { state });
    } catch (err) {
      showErrorAlert({
        title: `Could not create a playlist from "${file.name}"`,
        content: err instanceof Error ? err.message : String(err),
      });
    }
  };

  const actions = (online: boolean): TitleAction[] => {
    const createPage = replaceRouteParams('PLAYLIST', { id: NEW_ID });
    return [
      {
        iconLeft: 'plus',
        title: 'New playlist',
        onClick: guard(online, () =>
          navigate(online ? `${createPage}?online=1` : createPage),
        ),
      },
      {
        iconLeft: 'file-import',
        title: 'Create from JSON',
        onClick: guard(online, () => void createFromFile(online)),
      },
    ];
  };

  return { local: actions(false), online: actions(true) };
}
