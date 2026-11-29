# Repeater backend

NestJS + PostgreSQL (TypeORM) + JWT auth + Swagger.

## Setup

```bash
npm install
cp .env.example .env   # then edit values
npm run start:dev
```

Needs Node 20.19+ / 22.13+ and a running PostgreSQL with the database from `DB_NAME` created.
With `DB_SYNCHRONIZE=true` tables are created automatically (development only).

## Env params

| Name             | Default | Description                         |
| ---------------- | ------- | ----------------------------------- |
| `PORT`           | `3000`  | HTTP port                           |
| `DB_HOST`        | —       | Postgres host                       |
| `DB_PORT`        | `5432`  | Postgres port                       |
| `DB_USER`        | —       | Postgres user                       |
| `DB_PASSWORD`    | —       | Postgres password                   |
| `DB_NAME`        | —       | Database name                       |
| `DB_SYNCHRONIZE` | `false` | Auto-create tables from entities    |
| `JWT_SECRET`     | —       | Secret used to sign tokens          |
| `JWT_EXPIRES_IN` | `7d`    | Token lifetime (`1h`, `7d`, ...)    |

The app refuses to start if a required param is missing.

## API

Swagger UI: `http://localhost:3000/docs` (JSON: `/docs-json`).

| Method | Path            | Auth   | Description                     |
| ------ | --------------- | ------ | ------------------------------- |
| GET    | `/ping`         | —      | Health check, returns `pong`    |
| POST   | `/auth/sign-up` | —      | Create user, returns JWT        |
| POST   | `/auth/sign-in` | —      | Returns JWT                     |
| GET    | `/auth/me`      | Bearer | Current user                    |

Protect new routes with `@UseGuards(AuthGuard)` and read the user with `@CurrentUser()`.
