import { KModal } from 'react-uikit';
import { popupClosed, usePopup } from '../../store/popup';
import { POPUPS } from './popups';
import type { ComponentType } from 'react';

/** The one `KModal` of the app. Rendered once in `App`, controlled by `store/popup.ts` */
export function PopupHost() {
  const popup = usePopup();

  // `contentProps` were stored together with `name` by `showPopup.ts`, so they match
  const Content = popup.name
    ? (POPUPS[popup.name] as ComponentType<object>)
    : null;

  return (
    <KModal
      isShown={popup.isShown}
      close={popupClosed}
      className={popup.modalProps.className}
      style={popup.modalProps.style}
    >
      {Content && <Content key={popup.showId} {...popup.contentProps} />}
    </KModal>
  );
}
