import { defineConfig } from 'tsdown';

/** Bundles `src/index.ts` and everything it imports into `dist/index.js` + `dist/index.d.ts` */
export default defineConfig({
  entry: ['src/index.ts'],
  format: 'esm',
  dts: true,
  sourcemap: false,
  clean: true,
  outDir: 'dist',
  /** Emit `.js`/`.d.ts` (package is `type: module`) instead of `.mjs`/`.d.mts` */
  fixedExtension: false,
});
