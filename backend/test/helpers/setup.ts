import { afterAll, beforeAll, beforeEach } from 'vitest';
import { createTestApp, resetDb, type TestApp } from './app';

/**
 * Starts the app once for the test file and empties the database before each test.
 * Use the returned getter inside tests: `const t = useTestApp(); ... t().api`
 */
export function useTestApp(): () => TestApp {
  let testApp: TestApp | undefined;
  beforeAll(async () => {
    testApp = await createTestApp();
  });
  beforeEach(() => resetDb(get().db));
  afterAll(() => testApp?.app.close());
  const get = () => {
    if (!testApp) throw new Error('Test app is not started');
    return testApp;
  };
  return get;
}
