import { useState } from 'react';
import { KSelect, type KSelectOption } from 'react-uikit';
import {
  readThemeChoice,
  setThemeChoice,
  type ThemeChoice,
} from '../../utils/theme';
import './styles.scss';

const OPTIONS: KSelectOption<ThemeChoice>[] = [
  { value: 'system', label: 'System', icon: 'circle-half-stroke' },
  { value: 'light', label: 'Light', icon: 'sun' },
  { value: 'dark', label: 'Dark', icon: 'moon' },
];

/** Theme of the site: light, dark, or the OS setting. Remembered in this browser */
export function ThemeSelect() {
  const [choice, setChoice] = useState(readThemeChoice);

  const change = (next: ThemeChoice) => {
    setThemeChoice(next);
    setChoice(next);
  };

  return (
    <div className="ThemeSelect" title="Theme">
      <KSelect
        options={OPTIONS}
        label="Current theme"
        value={choice}
        onChange={change}
      />
    </div>
  );
}
