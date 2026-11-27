# Repeater

WIP

Simple app for repeating stuff to remember in more efficiently.

## Backend

- Nest

## Frontend

- React

## API

### User

- Sign in (for publishing decks)

### Deck

- Create deck
- Delete deck (also deletes all items)
- Update deck

### Deck item

- Create deck item (also allow batch)
- Update deck item (also allow batch)
- Delete deck item (also allow batch)

## UX

### Main Page

- Display list of saved decks `UserDeck`. `id === -1` means it's local
- Can pick a deck and start practice
- Shuffle `UserDeck['items']`
- Can pick a deck and navigate to edit page

### Deck Learning

Support wasd, arrows and swipes.

In middle should display question in a card (similar to duolingo guess the word or image).

- Right. Go to next item. Mark as correct.
- Left. Go next. Mark as incorrect.
- Down. Show answer.
- Up. Go back to main page.
- At top left corner 2 actions.
  - Go to back page
  - Go back to previous or next card

### Deck Edit
Deck items displayed in table. Columns:
- Columns
  - 
