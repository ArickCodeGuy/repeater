import { useState } from 'react';
import { KButton } from 'react-uikit';
import { readTheme, setTheme } from '../../utils/theme';
import './styles.scss';

/**
 * Light or dark theme of the site, remembered in this browser.
 * Shows the current theme's icon; a click switches to the other one
 */
export function ThemeSelect() {
  const [theme, setThemeState] = useState(readTheme);
  const next = theme === 'dark' ? 'light' : 'dark';

  const toggle = () => {
    setTheme(next);
    setThemeState(next);
  };

  return (
    <KButton
      className="ThemeSelect"
      presetStyle="SECONDARY-TRANSPARENT"
      iconLeft={theme === 'dark' ? 'moon' : 'sun'}
      title={`${theme === 'dark' ? 'Dark' : 'Light'} theme. Click for ${next}`}
      onClick={toggle}
    />
  );
}
