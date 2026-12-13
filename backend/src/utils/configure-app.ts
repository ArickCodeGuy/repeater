import { ValidationPipe } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';

/**
 * Settings every request goes through. Shared by `main.ts` and the e2e tests,
 * so tests run against the same app as production
 */
export function configureApp(app: NestExpressApplication): void {
  // A full deck (1024 items, up to 10 000 characters per side, ~41 MB in Cyrillic)
  // is far above the 100 KB default
  app.useBodyParser('json', { limit: '50mb' });
  app.setGlobalPrefix('api/v1');
  app.enableCors();
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
}
