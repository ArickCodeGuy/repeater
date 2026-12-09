import { copyFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';

/**
 * Copies `index.html` to `404.html` after the build. GitHub Pages serves `404.html` for paths
 * it has no file for (`/repeater/deck/5`), so deep links and reloads open the app,
 * which then routes by the URL
 */
export function spaFallbackPage(): Plugin {
  let outDir = 'dist';
  return {
    name: 'spa-fallback-page',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      copyFileSync(join(outDir, 'index.html'), join(outDir, '404.html'));
    },
  };
}
