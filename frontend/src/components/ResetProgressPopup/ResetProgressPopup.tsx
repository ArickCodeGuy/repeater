import { KButton, KModal, KTitle } from 'figmaclone-uikit';
import './styles.scss';
import type { ResetProgressPopupProps } from './types';

/** Asks to confirm resetting a playlist's practice stats */
export function ResetProgressPopup({
  isShown,
  close,
  name,
  onConfirm,
}: ResetProgressPopupProps) {
  const confirm = () => {
    onConfirm();
    close();
  };

  return (
    <KModal className="ResetProgressPopup" isShown={isShown} close={close}>
      <KTitle>Reset progress?</KTitle>
      <p>
        Practice stats of "{name}" will be deleted: every card's success rate
        starts over. This can't be undone. The cards stay.
      </p>
      <div className="actions">
        <KButton presetStyle="SECONDARY" onClick={close}>
          Cancel
        </KButton>
        <KButton iconLeft="rotate-left" onClick={confirm}>
          Reset progress
        </KButton>
      </div>
    </KModal>
  );
}
