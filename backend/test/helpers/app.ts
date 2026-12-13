import type { INestApplication } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { DataSource } from 'typeorm';
import { AppModule } from '../../src/app.module';
import { configureApp } from '../../src/utils/configure-app';
import { TEST_DB_SUFFIX } from './test-env';

export type TestApp = {
  app: INestApplication;
  db: DataSource;
  /** Requests to the app, paths without `/api/v1` */
  api: ReturnType<typeof createApi>;
};

const createApi = (app: INestApplication) => {
  const http = () => request(app.getHttpServer());
  const url = (path: string) => `/api/v1${path}`;
  return {
    get: (path: string) => http().get(url(path)),
    post: (path: string) => http().post(url(path)),
    delete: (path: string) => http().delete(url(path)),
  };
};

/** The whole app, set up as in `main.ts`, on the test database */
export async function createTestApp(): Promise<TestApp> {
  const module = await Test.createTestingModule({ imports: [AppModule] }).compile();
  const app = module.createNestApplication<NestExpressApplication>({ logger: false });
  configureApp(app);
  await app.init();
  const db = app.get(DataSource);
  const [{ name }] = await db.query<{ name: string }[]>('SELECT current_database() AS name');
  if (!name.endsWith(TEST_DB_SUFFIX)) {
    await app.close();
    throw new Error(
      `Refusing to run tests on database "${name}": it must end with ${TEST_DB_SUFFIX}`,
    );
  }
  return { app, db, api: createApi(app) };
}

/** Empties every table and restarts ids, so each test starts from scratch */
export async function resetDb(db: DataSource): Promise<void> {
  const tables = db.entityMetadatas.map((meta) => `"${meta.tableName}"`).join(', ');
  await db.query(`TRUNCATE ${tables} RESTART IDENTITY CASCADE`);
}
