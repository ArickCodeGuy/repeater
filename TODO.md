# TODO

## Iteration 1

### Back

- [x] Create nest backend
- [x] Connect to postgres
- [x] Write `GET` `/ping`
- [x] Auth with jwt
- [x] Swagger
- [x] env params to connect to db, port

### Front

- [x] Copy base from `figma-clone`
- [x] Copy `uikit`
- [x] Add table component to `uikit`
- [x] Create `DeckItemContentString`
- [x] Create main page
- [x] Create deck learning page

## Iteration 2

### Backend

- [x] POST `/api/v1/deck/create` for creating deck (empty and with items)
- [x] POST `/api/v1/deck/update` for deck update
- [x] DELETE `/api/v1/deck/{id}` for deck delete

### Frontend

- [x] Create mock deck.
- [x] Create page for edit deck and edit playlist

## Iteration 3

### Backend

- [x] GET `/api/v1/deck/full/:id` returns `DeckFullDto` by id
- [x] GET `/api/v1/deck/list?ids=1,2,3` returns `DeckDto[]`

### Frontend

- [x] Display list of decks on main page
- [x] Display list of playlist on main page

## Iteration 4

## Backend

## Frontend

- [x] Create local deck.
- [x] Create local playlist from deck.
- [x] On `PlaylistView` added column `Success rate`.
- [x] Add group actions in `KTable`.
- [x] Add action to move from `added_items` to `deleted_items`.
- [x] Create card for displaying `DeckItemContent` (`DeckItemContentEdit`).
- [x] On edit playlist. Add group add to `added_items`.
- [x] On edit playlist. Add group action to add `deleted_items`.

## Iteration 5

### Backend

- [x] Add `is_public` boolean flag for decks
- [x] Add publish and unpublish endpoint for publishing and hiding decks
- [x] Create `UserPlaylist` table
- [x] Create `UserDeck` table
- [x] Create GET `/api/v1/user/info` returns `UserInfoDto`
- [x] Create POST `/api/v1/user-playlist`
- [x] Create DELETE `/api/v1/user-playlist`
- [x] Create POST `/api/v1/user-deck`
- [x] Create DELETE `/api/v1/user-deck`

### Frontend

- [x] Game page swipes animation
- [x] Save and update stats locally
- [x] Add final card on game finish with stats
- [x] On main page fetch `user-info` and use it
- [ ] Add header for play page
  - [ ] Exit session (without save)
  - [ ] Go to previous card (does not update stats)
  - [ ] Go to next card (does not update stats)
  - [ ] Session time on right
- [ ] Add session time on game end card
- [ ] Fix `KModal` flashing for 1 frame on page load
- [ ] Limit offline decks count to 5
- [ ] Limit deck item count for deck to `1000`
- [x] Divide decks into online only and offline only.
- [x] Download deck as JSON
- [x] Creating deck from JSON

## Backlog

### Backend

- [ ] Add search for tags, name, description
- [ ] Add tags to decks
- [ ] GET `/api/v1/playlist/full/:id`

### Frontend

- [ ] Add prop. Pass component in body cell `KTable`
- [ ] Create webapp from frontend
