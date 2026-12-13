/** Suffix of the test database name: tests refuse to empty any other database */
export const TEST_DB_SUFFIX = '_test';

/**
 * Env of the app under test: the database server from `.env` (or local defaults),
 * but database `<DB_NAME>_test`, created from the entities. Process env wins over
 * `.env` in `ConfigModule`, so the app never touches the development database
 */
export function testEnv(env: Record<string, string>): Record<string, string> {
  const name = env.DB_NAME || 'repeater';
  return {
    DB_HOST: env.DB_HOST || 'localhost',
    DB_PORT: env.DB_PORT || '5432',
    DB_USER: env.DB_USER || 'postgres',
    DB_PASSWORD: env.DB_PASSWORD || 'postgres',
    DB_NAME: name.endsWith(TEST_DB_SUFFIX) ? name : name + TEST_DB_SUFFIX,
    DB_SYNCHRONIZE: 'true',
    JWT_SECRET: 'test-secret',
    JWT_EXPIRES_IN: '7d',
  };
}
