import './styles.scss';
import { KButton } from 'figmaclone-uikit';
import { showLoginPopup } from '../Popup/showPopup';
import { Link } from 'react-router-dom';
import { ROUTER_ROUTES } from '../../router/constants';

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
        <div className="left">
          {/* <Burger /> */}
          <Link to={ROUTER_ROUTES.HOME} className="link">
            Go Home
          </Link>
        </div>

        <div className="right">
          {/* TODO: if logged in display name */}
          <div className="name">Name</div>
          {/* TODO: Log out on click */}
          <KButton presetStyle="SECONDARY"> Log out </KButton>
          {/* TODO: Hide if logged in */}
          <KButton onClick={showLoginPopup} presetStyle="SECONDARY">
            Login
          </KButton>
        </div>
      </div>
    </header>
  );
}
