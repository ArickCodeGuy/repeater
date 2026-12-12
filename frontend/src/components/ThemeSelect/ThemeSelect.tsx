import { useState } from 'react';
import { KButton } from 'react-uikit';
import type { KIconProps } from 'react-uikit';
import {
  readThemeChoice,
  setThemeChoice,
  type ThemeChoice,
} from '../../utils/theme';
import './styles.scss';

/** Order the button goes through; after the last one it starts again */
const THEMES: {
  value: ThemeChoice;
  label: string;
  icon: KIconProps['name'];
}[] = [
  { value: 'system', label: 'System', icon: 'circle-half-stroke' },
  { value: 'light', label: 'Light', icon: 'sun' },
  { value: 'dark', label: 'Dark', icon: 'moon' },
];

/**
 * Theme of the site: light, dark, or the OS setting. Remembered in this browser.
 * Each click switches to the next theme
 */
export function ThemeSelect() {
  const [choice, setChoice] = useState(readThemeChoice);
  const index = Math.max(
    0,
    THEMES.findIndex((theme) => theme.value === choice),
  );
  const current = THEMES[index];
  const next = THEMES[(index + 1) % THEMES.length];

  const change = () => {
    setThemeChoice(next.value);
    setChoice(next.value);
  };

  return (
    <KButton
      className="ThemeSelect"
      presetStyle="SECONDARY-TRANSPARENT"
      iconLeft={current.icon}
      title={`Theme: ${current.label}. Click for ${next.label}`}
      onClick={change}
    ></KButton>
  );
}
