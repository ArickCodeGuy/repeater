import { readStorage } from './readStorage';
import { writeStorage } from './writeStorage';

/** `system` follows the OS setting (`prefers-color-scheme`) */
export type ThemeChoice = 'system' | 'light' | 'dark';

const THEME_KEY = 'repeater:theme';
const CHOICES: ThemeChoice[] = ['system', 'light', 'dark'];
/** Browser UI color per theme, same as the page background (uikit `--bgc-*`) */
const THEME_COLORS = { light: '#dddddd', dark: '#282828' } as const;

const darkQuery = () => window.matchMedia('(prefers-color-scheme: dark)');

export function readThemeChoice(): ThemeChoice {
  return readStorage<ThemeChoice>(THEME_KEY, 'system', (v) =>
    CHOICES.includes(v as ThemeChoice),
  );
}

/** Light or dark for `choice`, resolving `system` with the OS setting */
function resolveTheme(choice: ThemeChoice): 'light' | 'dark' {
  if (choice !== 'system') return choice;
  return darkQuery().matches ? 'dark' : 'light';
}

/** Shows the page in `choice`: the uikit is dark by default, `body.light` switches it */
export function applyTheme(choice: ThemeChoice = readThemeChoice()): void {
  const theme = resolveTheme(choice);
  document.body.classList.toggle('light', theme === 'light');
  // Native controls and scrollbars follow too
  document.documentElement.style.colorScheme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', THEME_COLORS[theme]);
}

/** Stores and shows `choice` */
export function setThemeChoice(choice: ThemeChoice): void {
  writeStorage(THEME_KEY, choice);
  applyTheme(choice);
}

/**
 * Applies the stored theme now (before the first render: no flash of the wrong theme)
 * and again when the OS setting changes while it is `system`
 */
export function initTheme(): void {
  applyTheme();
  darkQuery().addEventListener('change', () => {
    if (readThemeChoice() === 'system') applyTheme('system');
  });
}
