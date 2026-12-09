import { MAX_USER_DECKS, type UserInfoDto } from '@repeater/shared';
import type { KTitleProps } from 'figmaclone-uikit';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { showErrorAlert } from '../../components/Alert/showAlert';
import { showLoginPopup } from '../../components/Popup/showPopup';
import { useCreateDeckFromFile } from '../../hooks/useCreateDeckFromFile';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { canAddLocalDeck } from '../../storage/localDecksStorage';
import { LOCAL_DECKS_LIMIT_MESSAGE } from '../../storage/LimitError';
import { selectIsLoggedIn } from '../../store/auth';
import { NEW_ID } from '../../utils/newId';
import type { DeckCreateRouteState } from '../DeckView/types';

type TitleAction = NonNullable<KTitleProps['actions']>[number];

const ONLINE_DECKS_LIMIT_MESSAGE = `You can have at most ${MAX_USER_DECKS} online decks. Remove one from your online decks first`;

/**
 * "New deck" and "Create from file" of the main page's deck titles.
 * Local ones create in this browser; online ones on the server (sign in first)
 */
export function useDeckTitleActions(info: UserInfoDto | null): {
  local: TitleAction[];
  online: TitleAction[];
} {
  const navigate = useNavigate();
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const createLocalFromFile = useCreateDeckFromFile();
  const createOnlineFromFile = useCreateDeckFromFile({ online: true });
  const createPage = replaceRouteParams('DECK', { id: NEW_ID });

  /** Runs `action` if allowed: local deck limit, or signed in and below the online limit */
  const guard = (online: boolean, action: () => void) => () => {
    if (!online) {
      if (canAddLocalDeck()) action();
      else
        showErrorAlert({
          title: 'Deck limit reached',
          content: LOCAL_DECKS_LIMIT_MESSAGE,
        });
    } else if (!isLoggedIn) showLoginPopup();
    else if (info && info.decks.length >= MAX_USER_DECKS) {
      showErrorAlert({
        title: 'Online deck limit reached',
        content: ONLINE_DECKS_LIMIT_MESSAGE,
      });
    } else action();
  };

  const actions = (online: boolean): TitleAction[] => {
    const state: DeckCreateRouteState = { online };
    return [
      {
        iconLeft: 'plus',
        title: 'New deck',
        onClick: guard(online, () => navigate(createPage, { state })),
      },
      {
        iconLeft: 'file-import',
        title: 'Create from file',
        onClick: guard(
          online,
          () => void (online ? createOnlineFromFile : createLocalFromFile)(),
        ),
      },
    ];
  };

  return { local: actions(false), online: actions(true) };
}
