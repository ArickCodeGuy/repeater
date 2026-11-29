import type { Env } from '../types';

const required = (config: Record<string, unknown>, key: string): string => {
  const value = config[key];
  if (value === undefined || value === '') {
    throw new Error(`Missing required env variable: ${key}`);
  }
  return String(value);
};

const toNumber = (key: string, value: string): number => {
  const num = Number(value);
  if (!Number.isInteger(num)) {
    throw new Error(`Env variable ${key} must be an integer, got "${value}"`);
  }
  return num;
};

/** Used by `ConfigModule` to fail fast on bad or missing env params */
export const validateEnv = (config: Record<string, unknown>): Env => ({
  PORT: toNumber('PORT', String(config.PORT ?? '3000')),
  DB_HOST: required(config, 'DB_HOST'),
  DB_PORT: toNumber('DB_PORT', String(config.DB_PORT ?? '5432')),
  DB_USER: required(config, 'DB_USER'),
  DB_PASSWORD: required(config, 'DB_PASSWORD'),
  DB_NAME: required(config, 'DB_NAME'),
  DB_SYNCHRONIZE: String(config.DB_SYNCHRONIZE ?? 'false') === 'true',
  JWT_SECRET: required(config, 'JWT_SECRET'),
  JWT_EXPIRES_IN: String(config.JWT_EXPIRES_IN ?? '7d'),
});
