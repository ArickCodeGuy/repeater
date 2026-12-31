# Repeater backend: summary

How the backend is built, how a request travels through it, how it uses database
transactions, and why it is designed this way. For setup, env params and the endpoint list
see [README.md](README.md); the live API docs are at `/docs` (Swagger).

## Overview

| Part        | Choice                                                                     |
| ----------- | -------------------------------------------------------------------------- |
| Framework   | NestJS 12 on Express                                                       |
| Database    | PostgreSQL through TypeORM (entities, `EntityManager`, query builder)      |
| Auth        | Username + password (bcrypt hash), stateless JWT in `Authorization: Bearer` |
| Validation  | `class-validator` / `class-transformer` DTOs, global `ValidationPipe`      |
| Shared code | `@repeater/shared`: types, limits and constants used by the frontend too   |
| API docs    | `@nestjs/swagger`, generated from the controllers and DTOs                 |
| Tests       | Vitest + supertest end-to-end tests against a real `<DB_NAME>_test` database |

### Modules

| Module            | Routes (prefix `/api/v1`)                                                                 | Responsibility                                  |
| ----------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `AuthModule`      | `POST auth/sign-up`, `POST auth/sign-in`, `GET auth/me`                                   | Accounts, issuing JWTs, the two auth guards     |
| `UsersModule`     | —                                                                                         | `User` table access, used by `AuthModule`       |
| `DecksModule`     | `GET deck/full/:id`, `GET deck/list`, `POST deck/create`, `update`, `publish`, `unpublish`, `DELETE deck/delete/:id` | Decks and their cards                           |
| `UserDecksModule` | `POST user-deck/:id`, `DELETE user-deck/:id`                                              | Decks saved to an account (own or others' public) |
| `PlaylistsModule` | `POST playlist/create`, `update`, `DELETE playlist/delete/:id`, `GET game/:playlist_id`   | Online playlists, their stats, data for a game  |
| `UserInfoModule`  | `GET user/info`                                                                           | One call listing the account's decks and playlists |
| `PingController`  | `GET ping`                                                                                | Health check                                    |

### Data model

```
User 1 ──< Deck 1 ──< DeckItem
  │          │
  │          └──< UserDeck >── User      (decks saved to an account)
  │
  └──< Playlist ··· deck_id ··· Deck     (no foreign key, see design choices)
```

| Table      | Key columns                                                      | Deleted when                        |
| ---------- | ---------------------------------------------------------------- | ----------------------------------- |
| `User`     | `id`, `username` (unique), `password` (bcrypt hash)              | —                                   |
| `Deck`     | `id`, `name`, `description`, `is_public`, `user_id`              | its user is deleted (cascade)       |
| `DeckItem` | `id`, `deck_id` (indexed), `question`, `answer` (JSON strings)   | its deck is deleted (cascade)       |
| `UserDeck` | `(user_id, deck_id)` composite primary key                       | the user or the deck is deleted     |
| `Playlist` | `id`, `user_id`, `deck_id`, `items int[]`, `deleted_items int[]`, `stats` (JSON text) | its user is deleted (cascade) |

Limits come from `@repeater/shared/limits`: 1024 cards per deck, 64 saved decks and 64
playlists per user.

## Request flow

Every request passes the same layers. `configureApp()` sets the app-wide ones, and
`main.ts` and the e2e tests both call it, so the tests run the exact production pipeline.

```mermaid
sequenceDiagram
    participant C as Client
    participant E as Express (body parser, CORS)
    participant R as Router /api/v1
    participant G as Guard
    participant P as ValidationPipe
    participant Ctl as Controller
    participant S as Service
    participant DB as PostgreSQL
    C->>E: HTTP request
    E->>R: parsed JSON body (≤ 50 MB)
    R->>G: matched route
    G-->>C: 401 if the token is required and missing/invalid
    G->>P: request.user = JWT payload
    P-->>C: 400 if the DTO is invalid
    P->>Ctl: typed, whitelisted DTO
    Ctl->>S: user id + DTO
    S->>DB: queries (in a transaction for writes)
    DB-->>S: rows
    S-->>Ctl: shared DTO type
    Ctl-->>C: JSON (or 204), thrown HttpExceptions become 4xx
```

### The layers in order

1. **Express body parser**: JSON bodies up to 50 MB. The 100 KB default is too small for a
   full deck (1024 cards × up to 10 000 characters per side).
2. **CORS**: open (`enableCors()`), because the frontend is served from a different origin
   (GitHub Pages) than the API.
3. **Global prefix** `api/v1`: every route is versioned, and the Vite dev proxy forwards one path.
4. **Guard**, per controller:
   - `AuthGuard` needs `Authorization: Bearer <jwt>`. It verifies the token with
     `JWT_SECRET`, puts the payload (`{ sub: userId, username }`) on `request.user`, and
     answers `401` otherwise.
   - `OptionalAuthGuard` (deck reading only) never rejects: a valid token sets
     `request.user`, anything else means an anonymous request.

   The JWT is checked by signature alone, so no database query is needed. Controllers read
   the payload with `@CurrentUser()` or `@OptionalUser()`.
5. **`ValidationPipe`** with `whitelist: true, transform: true`. It turns the body or query
   into a DTO class, strips unknown properties, validates with the decorators, and answers
   `400` with the list of messages.
   - Nested objects are validated through `@ValidateNested` + `@Type`.
   - `@IsOptionalNotNull()` lets a missing field through but rejects `null`, because services
     default only `undefined`.
   - `ParseIntPipe` validates `:id` route params.
   - `DeckListQueryDto` parses `?ids=1,2,3` (also repeated `ids=`) into numbers before validating.
6. **Controller**: thin. It takes the user id and DTO, calls one service method, and sets the
   status code (`@HttpCode(200)` for POSTs that don't create, `204` for deletes). Swagger
   decorators document every response.
7. **Service**: all business rules. It checks ownership, visibility and limits, opens a
   transaction for writes, and maps entities to the shared DTO types (`toDeckFullDto`,
   `toPlaylistFullDto`, …), so entities never leak to the client.
8. **Errors**: services throw Nest `HttpException`s, and Nest's built-in exception filter
   turns them into `{ statusCode, message, error }`. Anything else becomes `500`.

### Status codes

| Code  | Meaning in this API                                                                 |
| ----- | ----------------------------------------------------------------------------------- |
| `400` | Invalid DTO, or a business rule on the input (card not in this deck, repeated id, too many cards) |
| `401` | Missing, invalid or expired token; wrong username or password on sign in            |
| `403` | Changing another user's deck (decks are public objects, so their existence isn't hidden) |
| `404` | Missing, **or not visible to you**: another user's private deck or any other user's playlist |
| `409` | Username taken; saved decks or playlists limit reached                              |

### Example: `POST /api/v1/deck/update`

1. `AuthGuard` verifies the token → `request.user.sub = 7`.
2. `ValidationPipe` builds a `DeckUpdateDto`: `id`, `name` (1–200 characters),
   `description` (≤ 2000), `items` (≤ 1024, each `id ≥ -1`, `question`/`answer` valid JSON
   ≤ 10 000 characters) and `delete_items` (≤ 1024 positive integers).
3. `DecksService.update` rejects an id that is both in `items` and in `delete_items` (`400`)
   before touching the database.
4. It opens a transaction:
   1. `findOwnDeck` loads the deck **with a row lock**, answering `404` if missing and `403` if not yours.
   2. It saves the name and description.
   3. `deleteDeckItems` checks every id belongs to this deck, then deletes them.
   4. `saveDeckItems` inserts `id: -1` items and updates the others, again checking ownership of every id.
   5. It counts the cards. Over 1024 means `400`, and the throw rolls back everything above.
   6. It reloads the deck with its cards, ordered by id.
5. On commit, the controller returns `200` with the full deck.

## How database transactions work

### The mechanism

Services inject the TypeORM `DataSource` and wrap writes in
`dataSource.transaction(async (manager) => { ... })`. TypeORM then:

1. takes a connection from the pool and runs `BEGIN`;
2. passes an `EntityManager` bound to that connection. Every query that must be part of
   the transaction goes through this `manager`, which is why helpers such as `findOwnDeck`
   and `saveDeckItems` take `manager` as their first argument;
3. runs `COMMIT` when the callback resolves, or `ROLLBACK` when it throws, and then
   re-throws the error.

Throwing an `HttpException` therefore both answers the client (`400`, `403`…) and undoes
every change made so far. No partial deck or half-saved playlist can remain.

The isolation level is PostgreSQL's default, **READ COMMITTED**: each statement sees data
committed before it started. That is not enough on its own for "read, check, then write"
logic, so the services add **row locks** (`SELECT … FOR UPDATE`, TypeORM's
`lock: { mode: 'pessimistic_write' }`) where two requests could race.

### Which operations use transactions, and why

| Operation                  | Transaction | Lock                                 | What could go wrong without it                                        |
| -------------------------- | ----------- | ------------------------------------ | --------------------------------------------------------------------- |
| `deck/create`              | yes         | user row (limit check)               | Deck created but the `UserDeck` row or the cards fail; two parallel creates both passing the 64-deck limit |
| `deck/update`              | yes         | deck row                             | Two edits interleaving; the 1024-card limit checked against stale counts; half-applied changes on an error |
| `deck/publish`/`unpublish` | yes         | deck row                             | Racing with a concurrent update or delete of the same deck            |
| `deck/delete`              | yes         | deck row                             | Deleting while an update of the same deck is in progress              |
| `user-deck` add            | yes         | user row (limit check)               | Two parallel adds both passing the 64-deck limit                      |
| `playlist/create`          | yes         | user row (limit check)               | Two parallel creates both passing the 64-playlist limit               |
| `playlist/update`          | yes         | playlist row                         | Two devices saving stats at once, one overwriting a half-checked state |
| `user-deck` remove, `playlist/delete` | no | —                                   | One `DELETE … WHERE id AND user_id`: already atomic. `affected = 0` means `404` |
| All reads                  | no          | —                                    | Read-only; at worst two queries see two committed states              |
| `auth/sign-up`             | no          | — (unique index on `username`)       | See known limitations                                                 |

### Locking patterns

- **Lock the row you are about to change** (`findOwnDeck`, `findOwnPlaylist({ lock: true })`).
  A second update of the same deck waits on `SELECT … FOR UPDATE` until the first one commits,
  then reads the new state. Updates to *different* decks never wait for each other.
- **Lock the parent row to protect a count** (`assertUserDecksLimit`, `assertPlaylistsLimit`).
  "Count, then insert if under 64" is unsafe even inside a transaction, because two
  transactions can both count 63. Both helpers first lock the user's `User` row, so a user's
  creates run one after another and each count sees the previous insert. Other users are
  unaffected.
- **Check limits after changes when that's simpler** (`deck/update`). The final card count
  depends on creates, updates and deletes together, so the service applies them, counts, and
  throws if the result is over 1024. The rollback makes this as safe as checking first.
- **Let the database enforce relations**: `ON DELETE CASCADE` foreign keys remove a deck's
  cards and `UserDeck` rows, and a user's decks and playlists, in the same statement.
  Nothing has to be cleaned up by hand.
- **One explicit lock per transaction**: each transaction locks a single row (the user for a
  limit check, or the deck or playlist being changed). No transaction waits for a second
  lock while holding the first, so two of them can't deadlock each other.

## Design choices

**Thin controllers, services with all rules, small helpers.** Controllers only map HTTP to a
method call and document responses. Rules shared by services are small exported functions:
`canReadDeck`, `findOwnDeck`, `saveDeckItems`, `assertUserDecksLimit`, `findPlaylistDeck`…
They take an `EntityManager`, so the same helper works inside any transaction, and each one
stays a few dozen lines.

**Types shared with the frontend.** DTO classes `implement` the types from `@repeater/shared`,
and limits (`MAX_DECK_ITEMS`…) and `NEW_DECK_ITEM_ID` come from there too. If the API shape
changes, both apps fail to compile instead of drifting apart at runtime. The classes exist
only because validation and Swagger need decorators.

**Stateless JWT auth.** No sessions table and no database lookup per request. Tokens expire
after `JWT_EXPIRES_IN` (default `7d`). The cost: a token can't be revoked before it expires,
and changing `JWT_SECRET` signs everyone out (the frontend handles that `401` by logging out).

**Hide what you can't see (`404`, not `403`).** Another user's private deck, or anyone else's
playlist, answers exactly like a missing one, so ids can't be probed for existence. Changing
someone's *readable* deck answers `403`, because its existence isn't secret.

**Private by default, publish explicitly.** New decks have `is_public = false`. Publishing is
a separate endpoint, so editing a deck can never make it public by accident.

**Saved decks are links (`UserDeck`), not copies.** Saving someone's public deck stores a
`(user_id, deck_id)` pair: updates by the author reach everyone, storage stays small, and
saving twice is a no-op. When the author makes a deck private again, `user/info` hides it but
keeps the link, so it comes back if republished.

**Playlists reference a deck without a foreign key.** A playlist stores `deck_id` and arrays
of card ids. Deleting a deck (or making it private) must not delete other users' playlists
and their stats. `game/:id` then answers `404` for that deck, and the frontend explains it.
Card ids are checked against the deck on create and update (`assertPlaylistCards`).

**One-request batch edits.** `deck/update` takes the changed cards (`id: -1` creates) and
`delete_items` in a single call, applied atomically. The editor saves with one request and
gets the authoritative deck back, ids of new cards included. Cards not listed stay untouched,
so the client sends only what changed.

**Card content and stats stored as JSON text.** `question`/`answer` hold a serialized
`DeckItemContent`, so the content format can grow (images, rich text) without schema changes;
the backend only checks it is valid JSON. Playlist `stats` is one JSON document, always read
and written whole by its single owner, so splitting it into tables would add joins without
benefit. Card id lists are Postgres `int[]` columns for the same reason.

**Validation at the edge, rules in the service.** Shape and size limits are DTO decorators:
declarative, documented in Swagger, and rejected before any query. Rules that need the
database (ownership, "card belongs to this deck", counts) live in services. Unknown fields
are stripped, so clients can't set `user_id` or `is_public` through a body.

**Fail fast on configuration.** `validateEnv` checks env variables at startup (required
values, integer ports), so a misconfigured deploy crashes at boot rather than on the first
request.

**Real-database tests.** E2E tests start the real app (`configureApp`) against a separate
`<DB_NAME>_test` database. The test app refuses any database name not ending in `_test`, so
tests can't wipe real data. 201 tests in 16 files cover every endpoint's success and error
cases. They found real bugs, such as a missing `stats` giving `500` and `null` arrays being
accepted.

## Known limitations

- **Sign-up race**: sign-up checks the username, then inserts. Two simultaneous sign-ups with
  the same name pass the check, and the unique index rejects the second one as a `500`
  instead of `409`. Fix: catch Postgres error `23505` in `UsersService.create` and throw
  `ConflictException`.
- **Schema management**: tables come from `DB_SYNCHRONIZE=true` plus manual SQL scripts.
  The README points to `sql/2026-12-09-playlist-owner.sql`, but the `backend/sql/` folder
  isn't in the repo. TypeORM migrations would make schema changes repeatable on production.
- **Open CORS and no rate limiting**: any origin can call the API, and sign-in can be retried
  without limit. Restricting CORS to the frontend origin and adding `@nestjs/throttler` on
  `auth/*` would close both.
- **No token revocation**: see stateless JWT above. Shorter expiry plus refresh tokens is the
  usual fix if needed.
- **Large bodies**: the 50 MB body limit is needed for full decks, but it applies to every
  route. It could be raised only for `deck/create` and `deck/update`.
