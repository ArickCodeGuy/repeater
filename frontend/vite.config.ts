/// <reference types="vitest" />
import { readFileSync } from 'node:fs';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { DEFAULT_BACKEND_URL, DEFAULT_PORT, GH_PAGES_BASE } from './constants';
import { spaFallbackPage } from './vite/spaFallbackPage';

/** Matches the app's dark theme (`--bgc-dark` of the uikit) */
const THEME_COLOR = '#282828';

/** `version` of package.json, shown in the footer */
const APP_VERSION = (
  JSON.parse(
    readFileSync(new URL('./package.json', import.meta.url), 'utf8'),
  ) as {
    version: string;
  }
).version;

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // `.env`, `.env.local`, `.env.[mode]`... and real environment variables, which win.
  // Prefix `''` loads all of them, not only `VITE_*`: these are for this config only,
  // the app itself sees just `VITE_*` (see `.env.example`)
  const env = loadEnv(mode, '.', '');
  /** Path the site is served under: the repository's path on GitHub Pages, `/` elsewhere */
  const base = mode === 'gh-pages' ? GH_PAGES_BASE : '/';

  return {
    base,
    define: { __APP_VERSION__: JSON.stringify(APP_VERSION) },
    plugins: [
      react(),
      spaFallbackPage(),
      // Installable app: manifest + service worker that caches the app's files, so it opens
      // offline. API requests always go to the network. Updates install on the next visit
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
        manifest: {
          id: base,
          name: 'Repeater - Learning Made Easy',
          short_name: 'Repeater',
          description:
            'Flash cards: swipe to answer and repeat what you get wrong',
          start_url: base,
          scope: base,
          display: 'standalone',
          orientation: 'portrait',
          theme_color: THEME_COLOR,
          background_color: THEME_COLOR,
          icons: [
            { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
            {
              src: 'icons/maskable-512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          // Any page (`/deck/5`, `/game/1`…) opens the cached app offline. Icons are relative to `base`
          navigateFallback: `${base}index.html`,
          navigateFallbackDenylist: [/^\/api\//, /^\/docs/],
          globPatterns: ['**/*.{js,css,html,svg,png,ico,woff,woff2}'],
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          cleanupOutdatedCaches: true,
        },
      }),
    ],
    server: {
      port: Number(env.PORT) || DEFAULT_PORT,
      proxy: {
        '/api': {
          target: env.BACKEND_URL || DEFAULT_BACKEND_URL,
          changeOrigin: true,
        },
      },
    },
    test: {
      include: ['**/*.vitest.?(ts|js)'],
      globals: true,
    },
  };
});
