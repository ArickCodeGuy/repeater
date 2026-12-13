import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['test/**/*.e2e-spec.ts'],
    // e2e tests will share one database: run test files one at a time
    fileParallelism: false,
  },
  // Vitest's default compiler drops decorator metadata, which Nest needs for
  // dependency injection; SWC keeps it (reads `emitDecoratorMetadata` from tsconfig)
  plugins: [swc.vite({ module: { type: 'es6' } })],
});
