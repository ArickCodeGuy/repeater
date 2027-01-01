# TODO

## v1.0.3

### Backend

- Create nest backend
- Connect to postgres
- Write `GET` `/ping`
- Auth with jwt
- Swagger
- env params to connect to db, port
- POST `/api/v1/deck/create` for creating deck (empty and with items)
- POST `/api/v1/deck/update` for deck update
- DELETE `/api/v1/deck/{id}` for deck delete
- GET `/api/v1/deck/full/:id` returns `DeckFullDto` by id
- GET `/api/v1/deck/list?ids=1,2,3` returns `DeckDto[]`
- Add `is_public` boolean flag for decks
- Add publish and unpublish endpoint for publishing and hiding decks
- Create `UserPlaylist` table
- Create `UserDeck` table
- Create GET `/api/v1/user/info` returns `UserInfoDto`
- Create POST `/api/v1/user-playlist`
- Create DELETE `/api/v1/user-playlist`
- Create POST `/api/v1/user-deck`
- Create DELETE `/api/v1/user-deck`
- GET `/api/v1/playlist/:id`

### Frontend

- Copy base from `figma-clone`
- Copy `uikit`
- Add table component to `uikit`
- Create `DeckItemContentString`
- Create main page
- Create deck learning page
- Create mock deck.
- Create page for edit deck and edit playlist
- Display list of decks on main page
- Display list of playlist on main page
- Game page swipes animation
- Save and update stats locally
- Add final card on game finish with stats
- On main page fetch `user-info` and use it
- Add header for play page
  - Exit session (without save)
  - Go to previous card (does not update stats)
  - Go to next card (does not update stats)
  - Session time on right
- Add session time on game end card
- Divide decks into online only and offline only.
- Download deck as JSON
- Creating deck from JSON
- Fix `KModal` flashing for 1 frame on page load
- Fix `autofocus` on `KButton`
- `presetStyle` for `KTitle` actions
- Create webapp from frontend
- Record `total_time` and `play_count` in game stats
- Playlist edit add stats section
- Limit offline decks count to `10`
- Limit playlist count to `64` (front and back)
- Limit deck item count for deck to `1024` (front and back)
- Shuffle and play on playlist page
- Publish unpublish on deck page
- Save to server on deck page
- Remove id inputs, on tables
- "Upload online" should save local deck, upload online, navigate to created online deck
- Add about page and explain what site about and flow
- Divide current main into `/offline` and `/online` pages
- Add main page. Add 2 links to `/online` `/offline`
- Add breadcrumbs
- On game end, session end navigate to `/offline` if playlist is offline and to `/online` if playlist is online
- Replace "Go Home" link in header to icon
- On deck page add form-action "Create offline copy". Button navigates to offline deck create page with fields filled
- Footer links change
- `uikit` `--column-gap` for mobile is not set
- `className` to `KTitle`. `margin-top: 1em;`
- Double click on game card to copy content
- Make small buttons bigger. Make normal buttons smaller on mobile
- Fix `KTable` height. Prevents jumping if elements are added or removed.
- Show progress on game page (`current_idx` / `added_items`)
- On first join create demo deck and playlist
- Replace `figmaclone` name to `react-uikit`
- Theme choose
- Download as JSON `Playlist`
- Add actions to playlist section. `Create new` `Create from JSON`
- About for game page
- On `Playlist` create page allow to change `Deck`. Disallow to add items
- README.md update

## v1.0.4

### Backend

### Frontend

- `KTooltip` component
- `KTextarea` component
- Use textarea instead of input for line breaks
- Change theme select in header to button
- Tooltip on deck list section
- Tooltip on playlist list section
- Popup on game to explain layout and actions
- Tooltip on playlist edit page
- Delete item in deck from playlist page (if local or personal)
- Update item in deck from playlist page (if local or personal)

## v1.0.5

## Backend

- Tests for endpoints

### Frontend

- Pass component in body cell `KTable`
- Mobile table header a little bigger
- Escape to close KModal
- Add action hide-show answers
- Fix theme button

## v1.0.6

- Mobile tooltip fix
- Playlist creates with empty added_items

## v1.0.7

- Mobile tooltip fix
- Playlist edit new column `Last play success`

## v1.0.8

- Mobile go back confirmation popup
- Swipe confirmation popup

## v1.0.9

- Smaller build: `fetch` instead of axios, small store instead of Redux, pages loaded on demand

## v1.0.10

- `KCheckbox` border color change
- Button labels change to make it shorter

## v1.0.11

- Playlist page: "Remove all" and "Add all" of "Added cards" and "Remove all" of "Deleted cards" ask for confirmation
- Playlist page: "Deleted cards" row action and group action `To "Added cards"`
- Prettier config (`.prettierrc.json`), `pnpm format` / `pnpm format:check`
- ESLint config fixed: `pnpm --filter repeater-frontend lint` runs again (formatting rules left to Prettier)
