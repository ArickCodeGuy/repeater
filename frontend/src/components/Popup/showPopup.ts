import { store } from '../../store/store';
import {
  popupClosed,
  popupShown,
  type PopupContentProps,
  type PopupName,
} from '../../store/popup';
import { POPUPS_PROPS } from './popups';

function openPopup<N extends PopupName>(
  name: N,
  contentProps: PopupContentProps[N],
): void {
  const modalProps = POPUPS_PROPS[name];
  store.dispatch(popupShown({ name, modalProps, contentProps }));
}

/** Login / registration form */
export function showLoginPopup(): void {
  openPopup('login', {});
}

/** Asks to confirm, then deletes playlist `id` */
export function showDeletePlaylistPopup(id: number, name: string): void {
  openPopup('deletePlaylist', { id, name });
}

/** Asks to confirm, then deletes local deck `id` (playlists of it are kept) */
export function showDeleteDeckPopup(id: number, name: string): void {
  openPopup('deleteDeck', { id, name });
}

export function closePopup(): void {
  store.dispatch(popupClosed());
}
