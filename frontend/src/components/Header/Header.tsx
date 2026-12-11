import './styles.scss';
import { KButton } from 'react-uikit';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { useCurrentUserName } from '../../hooks/useCurrentUserName';
import { ROUTER_ROUTES } from '../../router/constants';
import { loggedOut } from '../../store/auth';
import { showSuccessAlert } from '../Alert/showAlert';
import { showLoginPopup } from '../Popup/showPopup';
import { ThemeSelect } from '../ThemeSelect/ThemeSelect';

export function Burger() {
  return (
    <div className="Burger">
      <span></span>
      <span></span>
      <span></span>
    </div>
  );
}

/** Home icon on the left; theme, the signed in user's name and "Log out" (or "Login") on the right */
export function Header() {
  const dispatch = useDispatch();
  const userName = useCurrentUserName();

  const logOut = () => {
    dispatch(loggedOut());
    showSuccessAlert({ title: 'Logged out' });
  };

  return (
    <header className="Header">
      <div className="container">
        <div className="left">
          {/* <Burger /> */}
          <Link
            to={ROUTER_ROUTES.HOME}
            className="home-link"
            title="Home"
            aria-label="Home"
          >
            {/* Public files sit under the base path: `/repeater/` on GitHub Pages */}
            <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" />
          </Link>
        </div>

        <div className="right">
          <ThemeSelect />
          {userName !== null ? (
            <>
              <div className="name" title={userName}>
                {userName}
              </div>
              <KButton presetStyle="SECONDARY" onClick={logOut}>
                Log out
              </KButton>
            </>
          ) : (
            <KButton onClick={showLoginPopup} presetStyle="SECONDARY">
              Login
            </KButton>
          )}
        </div>
      </div>
    </header>
  );
}
