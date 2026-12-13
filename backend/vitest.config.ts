import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';
import { readEnvFile } from './test/helpers/read-env-file';
import { testEnv } from './test/helpers/test-env';

export default defineConfig({
  test: {
    include: ['test/**/*.e2e-spec.ts'],
    // Test files share one database: run them one at a time
    fileParallelism: false,
    // Same database server as `.env`, but its own database (see `testEnv`)
    env: testEnv(readEnvFile()),
    globalSetup: ['test/helpers/global-setup.ts'],
    hookTimeout: 30_000,
  },
  // Vitest's default compiler drops decorator metadata, which Nest needs for
  // dependency injection; SWC keeps it (reads `emitDecoratorMetadata` from tsconfig)
  plugins: [swc.vite({ module: { type: 'es6' } })],
});
