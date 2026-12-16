# TODO

## v1.0.3

### Backend

- [x] Create nest backend
- [x] Connect to postgres
- [x] Write `GET` `/ping`
- [x] Auth with jwt
- [x] Swagger
- [x] env params to connect to db, port
- [x] POST `/api/v1/deck/create` for creating deck (empty and with items)
- [x] POST `/api/v1/deck/update` for deck update
- [x] DELETE `/api/v1/deck/{id}` for deck delete
- [x] GET `/api/v1/deck/full/:id` returns `DeckFullDto` by id
- [x] GET `/api/v1/deck/list?ids=1,2,3` returns `DeckDto[]`
- [x] Add `is_public` boolean flag for decks
- [x] Add publish and unpublish endpoint for publishing and hiding decks
- [x] Create `UserPlaylist` table
- [x] Create `UserDeck` table
- [x] Create GET `/api/v1/user/info` returns `UserInfoDto`
- [x] Create POST `/api/v1/user-playlist`
- [x] Create DELETE `/api/v1/user-playlist`
- [x] Create POST `/api/v1/user-deck`
- [x] Create DELETE `/api/v1/user-deck`
- [x] GET `/api/v1/playlist/:id`

### Frontend

- [x] Copy base from `figma-clone`
- [x] Copy `uikit`
- [x] Add table component to `uikit`
- [x] Create `DeckItemContentString`
- [x] Create main page
- [x] Create deck learning page
- [x] Create mock deck.
- [x] Create page for edit deck and edit playlist
- [x] Display list of decks on main page
- [x] Display list of playlist on main page
- [x] Game page swipes animation
- [x] Save and update stats locally
- [x] Add final card on game finish with stats
- [x] On main page fetch `user-info` and use it
- [x] Add header for play page
  - [x] Exit session (without save)
  - [x] Go to previous card (does not update stats)
  - [x] Go to next card (does not update stats)
  - [x] Session time on right
- [x] Add session time on game end card
- [x] Divide decks into online only and offline only.
- [x] Download deck as JSON
- [x] Creating deck from JSON
- [x] Fix `KModal` flashing for 1 frame on page load
- [x] Fix `autofocus` on `KButton`
- [x] `presetStyle` for `KTitle` actions
- [x] Create webapp from frontend
- [x] Record `total_time` and `play_count` in game stats
- [x] Playlist edit add stats section
- [x] Limit offline decks count to `10`
- [x] Limit playlist count to `64` (front and back)
- [x] Limit deck item count for deck to `1024` (front and back)
- [x] Shuffle and play on playlist page
- [x] Publish unpublish on deck page
- [x] Save to server on deck page
- [x] Remove id inputs, on tables
- [x] "Upload online" should save local deck, upload online, navigate to created online deck
- [x] Add about page and explain what site about and flow
- [x] Divide current main into `/offline` and `/online` pages
- [x] Add main page. Add 2 links to `/online` `/offline`
- [x] Add breadcrumbs
- [x] On game end, session end navigate to `/offline` if playlist is offline and to `/online` if playlist is online
- [x] Replace "Go Home" link in header to icon
- [x] On deck page add form-action "Create offline copy". Button navigates to offline deck create page with fields filled
- [x] Footer links change
- [x] `uikit` `--column-gap` for mobile is not set
- [x] `className` to `KTitle`. `margin-top: 1em;`
- [x] Double click on game card to copy content
- [x] Make small buttons bigger. Make normal buttons smaller on mobile
- [x] Fix `KTable` height. Prevents jumping if elements are added or removed.
- [x] Show progress on game page (`current_idx` / `added_items`)
- [x] On first join create demo deck and playlist
- [x] Replace `figmaclone` name to `react-uikit`
- [x] Theme choose
- [x] Download as JSON `Playlist`
- [x] Add actions to playlist section. `Create new` `Create from JSON`
- [x] About for game page
- [x] On `Playlist` create page allow to change `Deck`. Disallow to add items
- [x] README.md update

## v1.0.4

### Backend

### Frontend

- [x] `KTooltip` component
- [x] `KTextarea` component
- [x] Use textarea instead of input for line breaks
- [x] Change theme select in header to button
- [x] Tooltip on deck list section
- [x] Tooltip on playlist list section
- [x] Popup on game to explain layout and actions
- [x] Tooltip on playlist edit page
- [x] Delete item in deck from playlist page (if local or personal)
- [x] Update item in deck from playlist page (if local or personal)

## v1.0.5

## Backend

- [x] Tests for endpoints

### Frontend

- [x] Pass component in body cell `KTable`
- [x] Mobile table header a little bigger
- [x] Escape to close KModal
- [x] Add action hide-show answers
- [x] Fix theme button

## v1.0.6

- [x] Mobile tooltip fix
- [x] Playlist creates with empty added_items

## v1.0.7

- [x] Mobile tooltip fix
- [x] Playlist edit new column `Last play success`

## v1.0.8

- [x] Mobile go back confirmation popup
- [x] Swipe confirmation popup

## v1.0.9

- [x] Smaller build: `fetch` instead of axios, small store instead of Redux, pages loaded on demand
