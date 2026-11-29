/**
 * Backend-only types.
 * Types shared with the frontend live in `@repeater/shared` (`/shared/src/types.ts`).
 */
import type { User } from '@repeater/shared';

/** Data stored inside the JWT */
export type JwtPayload = {
  /** User id */
  sub: User['id'];
  username: User['username'];
};

/** Validated environment variables */
export type Env = {
  PORT: number;
  DB_HOST: string;
  DB_PORT: number;
  DB_USER: string;
  DB_PASSWORD: string;
  DB_NAME: string;
  /** Auto-create tables from entities. Turn off in production. */
  DB_SYNCHRONIZE: boolean;
  JWT_SECRET: string;
  /** e.g. `1h`, `7d` */
  JWT_EXPIRES_IN: string;
};
