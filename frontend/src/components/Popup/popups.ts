import type { ComponentType } from 'react';
import type { PopupContentProps, PopupName } from '../../store/popup';
import { DeleteDeckPopup } from './DeleteDeckPopup';
import { DeletePlaylistPopup } from './DeletePlaylistPopup';
import { LoginPopup } from './LoginPopup';
import { KModalProps } from 'figmaclone-uikit';

/** Content component of every popup. Opened by the functions in `showPopup.ts` */
export const POPUPS: { [N in PopupName]: ComponentType<PopupContentProps[N]> } =
  {
    login: LoginPopup,
    deletePlaylist: DeletePlaylistPopup,
    deleteDeck: DeleteDeckPopup,
  };

export const POPUPS_PROPS: Record<PopupName, KModalProps> = {
  login: {
    style: {
      width: '250px',
      height: '250px',
    },
  },
  deletePlaylist: {
    style: {
      width: '320px',
      height: '220px',
    },
  },
  deleteDeck: {
    style: {
      width: '360px',
      height: 'auto',
    },
  },
};
