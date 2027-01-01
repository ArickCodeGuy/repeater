import { KButton, KModal, KTitle } from 'react-uikit';
import './styles.scss';
import type { ConfirmPopupProps } from './types';

/** Asks "are you sure?" before an action. Cancel is focused, so Enter doesn't confirm by accident */
export function ConfirmPopup({
  isShown,
  close,
  title,
  message,
  confirmText,
  confirmIcon,
  onConfirm,
}: ConfirmPopupProps) {
  const confirm = () => {
    onConfirm();
    close();
  };

  return (
    <KModal className="ConfirmPopup" isShown={isShown} close={close}>
      <KTitle>{title}</KTitle>
      <p>{message}</p>
      <div className="actions">
        <KButton autoFocus presetStyle="SECONDARY" onClick={close}>
          Cancel
        </KButton>
        <KButton iconLeft={confirmIcon} onClick={confirm}>
          {confirmText}
        </KButton>
      </div>
    </KModal>
  );
}
