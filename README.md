# Repeater

<a id="readme-top"></a>

<img src="frontend/public/icons/icon-192.png" alt="Repeater logo" width="96" align="right">

[README.md template](https://github.com/ArickCodeGuy/readme-template)

Repeater is a spaced-repetition app: make decks of question/answer cards, build playlists from
them and play them as flash cards until you remember them. It works fully offline as a PWA
(decks and playlists in the browser), and online with an account to save decks, publish them
for others and keep playlists with their stats across devices.

- App: [arickcodeguy.github.io/repeater](https://arickcodeguy.github.io/repeater/)
- API docs (Swagger): `http://localhost:3100/docs` when the backend runs locally
- Example decks to import: [`examples/`](examples/) (English B1–B2, Spanish A2–B1, Vietnamese)

## Table of Contents

- [Getting started](#getting-started)
- [Versions](#versions)
- [Contributing](#contributing)
- [Style guide](#style-guide)
- [Tests](#tests)
- [Optional](#optional)
- [Acknowledgments](#acknowledgments)
- [License](#license)

## Getting started

A pnpm workspace with three packages: `shared` (types and limits), `backend`, `frontend`.
Install from the repo root, so `@repeater/shared` is linked and built:

```cmd
pnpm install
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
pnpm dev
```

`pnpm dev` runs all three in parallel (or separately: `pnpm dev:shared`, `pnpm dev:backend`,
`pnpm dev:frontend`). Before the first run:

- Create the PostgreSQL database named in `backend/.env` (`DB_NAME`, default `repeater`).
  With `DB_SYNCHRONIZE=true` the tables are created from the entities (development only).
- The backend listens on port `3100`, the frontend dev server on `3000`, proxying `/api` to
  `BACKEND_URL` (default `http://localhost:3100`).

The frontend alone works without the backend: offline decks and playlists need no server.
More details: [backend/README.md](backend/README.md) (env params, endpoints, tables).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Versions

- Node - v26.14.0 (`.node-version`, `engines` in `package.json`)
- pnpm - 10.11.0 (`packageManager` in `package.json`)
- PostgreSQL - a running server for the backend and its tests
- [react-uikit](https://github.com/ArickCodeGuy/react-uikit) - the author's UI kit, installed from `react-uikit-version.tgz` in the repo root
  (not from the npm registry). Replace the tarball and the path in `frontend/package.json` to update it

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contributing

- Package manager: `pnpm` only (never `npm` or `yarn`)
- Formatting: Prettier with single quotes; 80 columns in `frontend/`,
  100 in `backend/`. 2 spaces, no tabs
- Linting: `pnpm --filter repeater-frontend lint` (ESLint)
- Type check before committing: `pnpm --filter repeater-frontend build`, `pnpm build`
- Changes go into [CHANGELOG.md](CHANGELOG.md) under the current version; the frontend
  version is in `frontend/package.json`
- Planned work: [TODO.md](TODO.md)
- Rules for AI agents (same as the style guide below): [AGENTS.md](AGENTS.md)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Style guide

`typescript` everywhere (frontend, backend, shared):

- **File structure**
  - Types used by both apps: `shared/src/types.ts` (imported as `@repeater/shared`); app-only
    types: that app's `src/types.ts`
  - Simple functions: one per file in the app's `utils/` folder
  - Files stay under ~100 lines: split into smaller files, components or hooks
  - Frontend: `views/<Page>/` for pages and their parts, `components/<Name>/` for reusable
    components, `hooks/` for hooks, `api/` for the backend calls, `store/` for app-wide state
  - Backend: one NestJS module per feature (`decks/`, `playlists/`…) with its controller,
    service, entities, `dto/` and helper files
- **File naming**: React components `PascalCase.tsx`, frontend utils and hooks `camelCase.ts`,
  backend files `kebab-case.ts` (`find-own-deck.ts`, `deck.entity.ts`)
- **Variable naming**: `snake_case` for object variables, primitives and object properties
  (API fields such as `deck_id`, `last_play_is_success`); `camelCase` for functions,
  `PascalCase` for classes, components and types
- **Types**: `type` aliases. Backend DTO classes `implement` the shared types, so both apps
  break at compile time if the API shape changes
- **Functions**: small exported functions; React function components and hooks, no class
  components. Backend: thin controllers, rules in services, helpers that take an `EntityManager`
- **Comments**: JSDoc (`/** … */`) on exports, explaining why rather than what

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Tests

Backend end-to-end tests send real HTTP requests to the whole app (Vitest + supertest), one
file per endpoint in `backend/test/`:

```cmd
cd backend
pnpm test:e2e
pnpm test:e2e test/deck-update
```

They need a PostgreSQL server and run on their own database `<DB_NAME>_test`, created on the
first run and emptied before each test. The test app refuses any database whose name doesn't
end with `_test`. The frontend has Vitest set up (`pnpm --filter repeater-frontend test`) but
no tests yet; it is checked by `tsc -b` and in the browser.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Optional

### Architecture

| Package    | Stack                                                          | Docs                                                       |
| ---------- | -------------------------------------------------------------- | ---------------------------------------------------------- |
| `frontend` | React 19, Vite 7, react-router 7, PWA (Workbox), `react-uikit` | —                                                          |
| `backend`  | NestJS 12, TypeORM, PostgreSQL, JWT, Swagger                   | [README](backend/README.md), [summary](backend/SUMMARY.md) |
| `shared`   | TypeScript types and limits, built with tsdown                 | —                                                          |

The frontend keeps offline decks and playlists in `localStorage` and talks to the backend
under `/api/v1` with a bearer token. [backend/SUMMARY.md](backend/SUMMARY.md) explains the
request flow, database transactions and design choices.

### Deploy to GitHub Pages

Published at https://arickcodeguy.github.io/repeater/ with the `gh-pages` package (pushes `frontend/dist` to the `gh-pages` branch).

1. Create `frontend/.env.gh-pages.local` (git-ignored) with the backend the site talks to: `VITE_API_URL=https://your-backend.example.com`. It must be HTTPS (the site is). Without it only local decks and playlists work. The backend allows any origin (CORS).
2. `cd frontend && pnpm deploy:gh-pages` (builds with `--mode gh-pages`: base path `GH_PAGES_BASE` from `frontend/constants.ts`, plus `404.html` so deep links open the app).
3. Once, in the repository settings: Pages → Source: "Deploy from a branch", branch `gh-pages`, folder `/ (root)`.

There is no CI: deploys are manual, and the backend is not deployed by this repo.

### Requirements

- Works offline: the PWA caches every page, and local decks and playlists need no account
- Limits (`shared/src/limits.ts`): 1024 cards per deck, 64 saved decks and 64 playlists per
  account, 10 local decks

### Contact

[@ArickCodeGuy](https://github.com/ArickCodeGuy)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Acknowledgments

[ArickCodeGuy/readme-template](https://github.com/ArickCodeGuy/readme-template) for this README's structure  
[Font Awesome Free](https://fontawesome.com/) icons (via `react-uikit`)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## License

No license yet: the repository has no `LICENSE` file.

<p align="right">(<a href="#readme-top">back to top</a>)</p>
