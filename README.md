# Repeater

Simple app for repeating stuff to remember it more efficiently.

## Backend

- Nest

## Frontend

- React
- Custom `uikit`

### Deploy to GitHub Pages

Published at https://arickcodeguy.github.io/repeater/ with the `gh-pages` package (pushes `frontend/dist` to the `gh-pages` branch).

1. Create `frontend/.env.gh-pages.local` (git-ignored) with the backend the site talks to: `VITE_API_URL=https://your-backend.example.com`. It must be HTTPS (the site is). Without it only local decks and playlists work. The backend allows any origin (CORS).
2. `cd frontend && pnpm deploy:gh-pages` (builds with `--mode gh-pages`: base path `GH_PAGES_BASE` from `frontend/constants.ts`, plus `404.html` so deep links open the app).
3. Once, in the repository settings: Pages → Source: "Deploy from a branch", branch `gh-pages`, folder `/ (root)`.
