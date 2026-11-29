import type { ConfigService } from '@nestjs/config';
import type { TypeOrmModuleOptions } from '@nestjs/typeorm';
import type { Env } from '../types';

export const getDbConfig = (
  config: ConfigService<Env, true>,
): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: config.get('DB_HOST', { infer: true }),
  port: config.get('DB_PORT', { infer: true }),
  username: config.get('DB_USER', { infer: true }),
  password: config.get('DB_PASSWORD', { infer: true }),
  database: config.get('DB_NAME', { infer: true }),
  synchronize: config.get('DB_SYNCHRONIZE', { infer: true }),
  autoLoadEntities: true,
});
