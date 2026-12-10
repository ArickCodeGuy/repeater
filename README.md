# Repeater

WIP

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

## API

### User

- Sign in (for publishing decks)

### Deck

- Create deck
- Delete deck (also deletes all items)
- Update deck
- Download deck

### Deck item

- Create deck item (also allow batch)
- Update deck item (also allow batch)
- Delete deck item (also allow batch)

## UX

### Main Page

- Display list of saved playlists `Playlist`. `id === -1` means it's local
- Can pick a deck and start practice
- Shuffle `Playlist['items']`
- Can pick a deck and navigate to edit page

### Deck Learning

Support wasd, arrows and swipes.

In middle should display question in a card (similar to duolingo guess the word or image).

- Right. Go to next item. Mark as correct.
- Left. Go next. Mark as incorrect.
- Up. Show answer.
- Down. Go back to main page.
- At top left corner actions:
  - Go to main page
  - Go back to previous or next card
  - Delete item from deck

### Deck Edit

Deck items displayed in table. Columns:

- id
- name
- description

Table items:

- id
- type
- value

### Playlist Edit

- deck_id
- name
- description

Added items table:

- id
- question
- answer

Deleted items table:

- id
- question
- answer
