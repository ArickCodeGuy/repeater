# TODO

## First Iteration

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

## Second Iteration

### Backend

- [x] POST `/api/v1/deck/create` for creating deck (empty and with items)
- [x] POST `/api/v1/deck/update` for deck update
- [x] DELETE `/api/v1/deck/{id}` for deck delete

### Frontend

- [x] Create mock deck.
- [x] Create page for edit deck and edit playlist
- [ ] On edit playlist. Make possible to add cards from deck to playlist.
- [ ] Create card for displaying `DeckItemContent`

## Third Iteration

### Backend

- [x] GET `/api/v1/deck/full/:id` returns `DeckFullDto` by id
- [x] GET `/api/v1/deck/list?ids=1,2,3` returns `DeckDto[]`

### Frontend

- [x] Display list of decks on main page
- [x] Display list of playlist on main page

## Fourth Iteration

## Backend

## Frontend

- [x] Create local deck.
- [x] Create local playlist from deck.
- [x] On `PlaylistView` added column `Success rate`.
