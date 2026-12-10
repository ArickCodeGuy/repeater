// `*.scss`, `*.css`, `*.svg`, `import.meta.env`... come from `vite/client` (`types` in tsconfig.app.json)

/** CSS bundle of the uikit (`dist/index.css`). CSS has no type declarations, so declare it here */
declare module 'figmaclone-uikit/styles';

interface ImportMetaEnv {
  /** Backend origin when the site is served elsewhere (GitHub Pages). Unset: the same origin */
  readonly VITE_API_URL?: string;
}

/** `version` of frontend/package.json, set at build time (`define` in vite.config.ts) */
declare const __APP_VERSION__: string;
