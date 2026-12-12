import { KButton, KModal, KTitle } from 'react-uikit';
import { useFocusWhenShown } from '../../hooks/useFocusWhenShown';

type EndSessionPopupProps = {
  isShown: boolean;
  close: () => void;
  onConfirm: () => void;
};

/** Asks to confirm leaving the game without saving the session's answers */
export function EndSessionPopup({
  isShown,
  close,
  onConfirm,
}: EndSessionPopupProps) {
  // "Keep playing" gets focus: Enter or Space on open does not end the session
  const actions = useFocusWhenShown<HTMLDivElement>(isShown);
  return (
    <KModal className="EndSessionPopup" isShown={isShown} close={close}>
      <KTitle>End session?</KTitle>
      <p>
        Your answers in this session won't be saved, and the cards' stats stay
        as they were.
      </p>
      <div className="actions" ref={actions}>
        <KButton presetStyle="SECONDARY" onClick={close}>
          Keep playing
        </KButton>
        <KButton iconLeft="xmark" onClick={onConfirm}>
          End session
        </KButton>
      </div>
    </KModal>
  );
}
