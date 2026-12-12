import { KButton, KModal, KTitle } from 'react-uikit';
import { PlayingTips } from '../../components/PlayingTips/PlayingTips';
import { useFocusWhenShown } from '../../hooks/useFocusWhenShown';

type GameHelpPopupProps = {
  isShown: boolean;
  close: () => void;
};

/** What the game's gestures, keys and header buttons do (same as the About page) */
export function GameHelpPopup({ isShown, close }: GameHelpPopupProps) {
  const actions = useFocusWhenShown<HTMLDivElement>(isShown);
  return (
    <KModal className="GameHelpPopup" isShown={isShown} close={close}>
      <KTitle>How to play</KTitle>
      <PlayingTips />
      <div className="actions" ref={actions}>
        <KButton onClick={close}>Got it</KButton>
      </div>
    </KModal>
  );
}
