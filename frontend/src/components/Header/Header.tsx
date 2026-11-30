import './styles.scss';
import { KButton } from 'figmaclone-uikit';
import { showLoginPopup } from '../Popup/showPopup';

export function Burger() {
  return (
    <div className="Burger">
      <span></span>
      <span></span>
      <span></span>
    </div>
  );
}

export function Header() {
  return (
    <header className="Header">
      <div className="container">
        <Burger />

        <KButton onClick={showLoginPopup}>Login</KButton>
      </div>
    </header>
  );
}
