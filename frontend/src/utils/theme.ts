import { readStorage } from './readStorage';
import { writeStorage } from './writeStorage';

export type Theme = 'light' | 'dark';

const THEME_KEY = 'repeater:theme';
const THEMES: Theme[] = ['light', 'dark'];
/** Browser UI color per theme, same as the page background (uikit `--bgc-*`) */
const THEME_COLORS = { light: '#dddddd', dark: '#282828' } as const;

/** The OS setting (`prefers-color-scheme`): used until a theme is chosen */
const osTheme = (): Theme =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

/** The chosen theme. Before the first choice (or the old `system` value): the OS one */
export function readTheme(): Theme {
  return readStorage<Theme>(THEME_KEY, osTheme(), (v) =>
    THEMES.includes(v as Theme),
  );
}

/** Shows the page in `theme`: the uikit is dark by default, `body.light` switches it */
function applyTheme(theme: Theme): void {
  document.body.classList.toggle('light', theme === 'light');
  // Native controls and scrollbars follow too
  document.documentElement.style.colorScheme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', THEME_COLORS[theme]);
}

/** Stores and shows `theme` */
export function setTheme(theme: Theme): void {
  writeStorage(THEME_KEY, theme);
  applyTheme(theme);
}

/** Applies the stored theme before the first render: no flash of the wrong theme */
export function initTheme(): void {
  applyTheme(readTheme());
}
