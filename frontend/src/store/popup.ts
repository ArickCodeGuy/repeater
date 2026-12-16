import type { KModalProps } from 'react-uikit';
import { createStore, useStore } from './createStore';

/** Popups that can be shown. Each name maps to a component in `components/Popup/popups.ts` */
export type PopupName = 'login' | 'deletePlaylist' | 'deleteDeck';

/** Props of each popup's content component. Plain data only, it is kept in `popupStore` */
export type PopupContentProps = {
  login: Record<string, never>;
  deletePlaylist: { id: number; name: string };
  deleteDeck: { id: number; name: string };
};

/** Serializable part of `KModalProps`. `children` and `close` come from `PopupHost` */
export type PopupModalProps = Pick<KModalProps, 'className' | 'style'>;

export type PopupStore = {
  isShown: boolean;
  /** Kept after closing, so the content stays visible during the close animation */
  name: PopupName | null;
  modalProps: PopupModalProps;
  contentProps: PopupContentProps[PopupName] | null;
  /** Changes on every show, so the content mounts fresh (e.g. an empty form) */
  showId: number;
};

const initialState: PopupStore = {
  isShown: false,
  name: null,
  modalProps: {},
  contentProps: null,
  showId: 0,
};

const popupStore = createStore(initialState);

export function popupShown(popup: {
  name: PopupName;
  modalProps?: PopupModalProps;
  contentProps?: PopupContentProps[PopupName];
}): void {
  popupStore.set((state) => ({
    isShown: true,
    name: popup.name,
    modalProps: popup.modalProps ?? {},
    contentProps: popup.contentProps ?? null,
    showId: state.showId + 1,
  }));
}

export function popupClosed(): void {
  popupStore.set((state) =>
    state.isShown ? { ...state, isShown: false } : state,
  );
}

export function usePopup(): PopupStore {
  return useStore(popupStore, (state) => state);
}
