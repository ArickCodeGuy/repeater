import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, it } from 'vitest';
import { PingController } from '../src/ping/ping.controller';
import { configureApp } from '../src/utils/configure-app';

/** Only `PingController`: the endpoint needs no database, so neither does this test */
describe('GET /api/v1/ping', () => {
  let app: NestExpressApplication;

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      controllers: [PingController],
    }).compile();
    app = module.createNestApplication<NestExpressApplication>();
    configureApp(app);
    await app.init();
  });

  afterAll(() => app.close());

  it('answers "pong"', () =>
    request(app.getHttpServer()).get('/api/v1/ping').expect(200).expect('pong'));

  it('is only under the api/v1 prefix', () =>
    request(app.getHttpServer()).get('/ping').expect(404));
});
