import { KButton, KModal, KTitle } from 'react-uikit';
import { PlayingTips } from '../../components/PlayingTips/PlayingTips';

type GameHelpPopupProps = {
  isShown: boolean;
  close: () => void;
};

/** What the game's gestures, keys and header buttons do (same as the About page) */
export function GameHelpPopup({ isShown, close }: GameHelpPopupProps) {
  return (
    <KModal className="GameHelpPopup" isShown={isShown} close={close}>
      <KTitle>How to play</KTitle>
      <PlayingTips />
      <div className="actions">
        <KButton autoFocus onClick={close}>
          Got it
        </KButton>
      </div>
    </KModal>
  );
}
