# Repeater backend

NestJS + PostgreSQL (TypeORM) + JWT auth + Swagger.

## Setup

The backend is a pnpm workspace; install from the repo root so `@repeater/shared` is linked and built:

```bash
# in repo root
pnpm install           # also builds shared/ (its `prepare` script)
cp backend/.env.example backend/.env   # then edit values
pnpm dev:shared        # terminal 1: rebuild shared types on change
pnpm dev:backend       # terminal 2
```

Shared types come from `@repeater/shared` (`/shared/src/types.ts`).
Backend-only types (env, JWT payload) stay in `src/types.ts`.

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

All routes are under `/api/v1`.

| Method | Path                   | Auth   | Description                                              |
| ------ | ---------------------- | ------ | -------------------------------------------------------- |
| GET    | `/api/v1/ping`         | —      | Health check, returns `pong`                             |
| POST   | `/api/v1/auth/sign-up` | —      | Create user, returns `AuthResponse`                      |
| POST   | `/api/v1/auth/sign-in` | —      | Returns `AuthResponse`                                   |
| GET    | `/api/v1/auth/me`      | Bearer | Current user                                             |
| POST   | `/api/v1/deck/create`  | Bearer | Body `DeckCreateDto`, all items `id: -1`. Returns `DeckFullDto` |
| POST   | `/api/v1/deck/update`  | Bearer | Body `DeckUpdateDto`, returns `DeckFullDto` (see below)  |
| DELETE | `/api/v1/deck/delete/{id}` | Bearer | Deletes the deck and its items. `204`; `403` if not the owner, `404` if missing |
| GET    | `/api/v1/deck/full/{id}` | —    | `DeckFullDto` (deck + items ordered by id). `404` if missing |
| GET    | `/api/v1/deck/list?ids=1,2,3` | — | `DeckDto[]` (no items) in the order of `ids`; missing ids skipped. Up to 500 ids |

`/deck/update`:

- Only the deck's owner can update it (`403` otherwise, `404` if it doesn't exist).
- Items with `id: -1` are created; other items are updated and must belong to this deck (`400` otherwise).
- `delete_items`: ids of items to delete. They must belong to this deck and can't also be in `items` (`400` otherwise).
- Items not listed anywhere are left unchanged. `version` goes up by 1 on every successful update.
- Runs in one transaction: on any error nothing is saved.

Tables: `User`, `Deck` (`user_id` → `User`), `DeckItem` (`deck_id` → `Deck`).
Deleting a user deletes their decks; deleting a deck deletes its items.

Protect new routes with `@UseGuards(AuthGuard)` and read the user with `@CurrentUser()`.
