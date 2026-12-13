import { DataSource } from 'typeorm';
import { readEnvFile } from './read-env-file';
import { testEnv } from './test-env';

/** Creates the test database once, before all test files, if it doesn't exist yet */
export default async function globalSetup(): Promise<void> {
  const env = testEnv(readEnvFile());
  // Connected to the server's default database: the test one may not exist yet
  const server = new DataSource({
    type: 'postgres',
    host: env.DB_HOST,
    port: Number(env.DB_PORT),
    username: env.DB_USER,
    password: env.DB_PASSWORD,
    database: 'postgres',
  });
  await server.initialize();
  try {
    const found = await server.query<unknown[]>('SELECT 1 FROM pg_database WHERE datname = $1', [
      env.DB_NAME,
    ]);
    // A name can't be a query parameter; it is `<DB_NAME>_test`, quoted
    if (!found.length) await server.query(`CREATE DATABASE "${env.DB_NAME.replace(/"/g, '""')}"`);
  } finally {
    await server.destroy();
  }
}
