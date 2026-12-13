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

Shared types (DTOs, limits) come from `@repeater/shared` (`/shared/src`).
Backend-only types (env, JWT payload) stay in `src/types.ts`.

Needs Node 20.19+ / 22.13+ and a running PostgreSQL with the database from `DB_NAME` created.
With `DB_SYNCHRONIZE=true` tables are created and updated from the entities (development only).

### Migrations

There are no TypeORM migrations; schema changes that synchronize can't apply to existing data
come as SQL scripts in `sql/`. Run them once, in date order, **before** starting a newer backend:

| Script                               | What it does                                                                                                   |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| `sql/2026-12-09-playlist-owner.sql`  | Moves playlist ownership from the removed `UserPlaylist` table to `Playlist.user_id`, then drops `UserPlaylist` |

```bash
psql -d repeater -f backend/sql/2026-12-09-playlist-owner.sql
```

## Tests

End-to-end tests in `test/` send real requests to the whole app (Vitest + supertest), one file per endpoint:

```bash
# in backend/
pnpm test:e2e                          # all
pnpm test:e2e test/deck-update         # files matching a name
```

They need the PostgreSQL server from `.env` (or `localhost:5432`, user and password `postgres`) and run on
their own database `<DB_NAME>_test`, created on the first run. Every table there is emptied before each
test; the app refuses to start a test on a database whose name doesn't end with `_test`.

## Env params

| Name             | Default | Description                         |
| ---------------- | ------- | ----------------------------------- |
| `PORT`           | `3000`  | HTTP port                           |
| `DB_HOST`        | —       | Postgres host                       |
| `DB_PORT`        | `5432`  | Postgres port                       |
| `DB_USER`        | —       | Postgres user                       |
| `DB_PASSWORD`    | —       | Postgres password                   |
| `DB_NAME`        | —       | Database name                       |
| `DB_SYNCHRONIZE` | `false` | Create/update tables from entities  |
| `JWT_SECRET`     | —       | Secret used to sign tokens          |
| `JWT_EXPIRES_IN` | `7d`    | Token lifetime (`1h`, `7d`, ...)    |

The app refuses to start if a required param is missing.

CORS is open to any origin (the frontend may be served elsewhere, e.g. GitHub Pages).
JSON bodies up to 50 MB are accepted (a full deck is large).

## API

Swagger UI: `http://localhost:3000/docs` (JSON: `/docs-json`).

All routes are under `/api/v1`. "Bearer" routes need `Authorization: Bearer <token>` (`401` without it);
"Optional" routes work signed out but show more to the signed in user.

### Auth

| Method | Path                   | Auth   | Description                         |
| ------ | ---------------------- | ------ | ----------------------------------- |
| GET    | `/api/v1/ping`         | —      | Health check, returns `pong`        |
| POST   | `/api/v1/auth/sign-up` | —      | Create user, returns `AuthResponse` |
| POST   | `/api/v1/auth/sign-in` | —      | Returns `AuthResponse`              |
| GET    | `/api/v1/auth/me`      | Bearer | Current user                        |

### Decks

| Method | Path                          | Auth     | Description                                                                                                          |
| ------ | ----------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------- |
| POST   | `/api/v1/deck/create`         | Bearer   | Body `DeckCreateDto`, all items `id: -1`. New deck is private and saved to your decks. Returns `DeckFullDto`; `409` at the online deck limit |
| POST   | `/api/v1/deck/update`         | Bearer   | Body `DeckUpdateDto`, returns `DeckFullDto` (see below)                                                              |
| POST   | `/api/v1/deck/publish`        | Bearer   | Body `{ id }`. Makes your deck public: other users can read it. Returns `DeckDto`                                    |
| POST   | `/api/v1/deck/unpublish`      | Bearer   | Body `{ id }`. Makes your deck private again. Returns `DeckDto`                                                      |
| DELETE | `/api/v1/deck/delete/{id}`    | Bearer   | Deletes your deck and its items. `204`                                                                               |
| GET    | `/api/v1/deck/full/{id}`      | Optional | `DeckFullDto` (deck + items ordered by id). `404` if missing or another user's private deck                          |
| GET    | `/api/v1/deck/list?ids=1,2,3` | Optional | `DeckDto[]` (no items) in the order of `ids`; missing and other users' private decks skipped. Up to 500 ids         |

Publish, unpublish, update and delete: `403` if the deck isn't yours, `404` if it doesn't exist.

`/deck/update`:

- Items with `id: -1` are created; other items are updated and must belong to this deck (`400` otherwise).
- `delete_items`: ids of items to delete. They must belong to this deck and can't also be in `items` (`400` otherwise).
- Items not listed anywhere are left unchanged.
- Runs in one transaction: on any error nothing is saved.

### Your account

| Method | Path                       | Auth   | Description                                                                                     |
| ------ | -------------------------- | ------ | ----------------------------------------------------------------------------------------------- |
| GET    | `/api/v1/user/info`        | Bearer | `UserInfoDto`: decks saved to your account (yours and public ones of others) and your playlists |
| POST   | `/api/v1/user-deck/{id}`   | Bearer | Saves a public (or your own) deck to your decks. `204`, saving twice is fine; `409` at the limit |
| DELETE | `/api/v1/user-deck/{id}`   | Bearer | Removes a deck from your decks; the deck itself stays. `204`, `404` if it isn't saved           |

### Playlists

A playlist belongs to one user and practices cards of one deck (public, or the owner's own).
Only its owner can read, play, update or delete it; for anyone else it doesn't exist (`404`).

| Method | Path                            | Auth   | Description                                                                                                          |
| ------ | ------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------- |
| POST   | `/api/v1/playlist/create`       | Bearer | Body `PlaylistCreateDto`. Returns `PlaylistFullDto` with empty stats; `409` at the playlist limit                    |
| POST   | `/api/v1/playlist/update`       | Bearer | Body `PlaylistUpdateDto`: everything but the deck, stats included. Returns `PlaylistFullDto`                         |
| DELETE | `/api/v1/playlist/delete/{id}`  | Bearer | Deletes the playlist and its stats. `204`                                                                            |
| GET    | `/api/v1/game/{playlist_id}`    | Bearer | `GameDto`: the playlist with its deck, to play or edit it                                                            |

Create and update: `items` and `deleted_items` must be cards of the deck, without repeats and not in both lists (`400`);
`404` if the deck is missing or another user's private deck.

### Limits

From `@repeater/shared` (`limits.ts`), checked on the server too:

| Limit                | Value | Where                                       |
| -------------------- | ----- | ------------------------------------------- |
| `MAX_USER_DECKS`     | 64    | Decks saved to an account (`409`)           |
| `MAX_USER_PLAYLISTS` | 64    | Playlists of a user (`409`)                 |
| `MAX_DECK_ITEMS`     | 1024  | Items in a deck (`400`)                     |
| —                    | 200   | Deck/playlist name length                   |
| —                    | 2000  | Deck/playlist description length            |
| —                    | 10000 | Characters per card side (JSON string)      |

Limit checks lock the user row, so concurrent requests can't go over a limit.

## Tables

| Table      | Columns / relations                                                                                     |
| ---------- | ------------------------------------------------------------------------------------------------------- |
| `User`     | `id`, `username`, password hash                                                                         |
| `Deck`     | `user_id` → `User` (owner), `name`, `description`, `is_public` (default `false`)                        |
| `DeckItem` | `deck_id` → `Deck`, `question`, `answer` (`DeckItemContent` as JSON strings)                            |
| `UserDeck` | `user_id` → `User`, `deck_id` → `Deck`: decks saved to an account                                       |
| `Playlist` | `user_id` → `User` (owner), `deck_id` (not a foreign key), `items`, `deleted_items`, `stats` (JSON)     |

Deleting a user deletes their decks, saved decks and playlists; deleting a deck deletes its items and
removes it from accounts. A playlist whose deck was deleted stays, but can't be played (`404`).

Protect new routes with `@UseGuards(AuthGuard)` and read the user with `@CurrentUser()`;
for optional sign in use `OptionalAuthGuard` and `@OptionalUser()`.
