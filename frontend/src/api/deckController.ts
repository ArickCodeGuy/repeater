import type {
  DeckCreateDto,
  DeckDto,
  DeckFullDto,
  DeckUpdateDto,
} from '@repeater/shared';
import { request } from './http';

const DECK_ERRORS: Record<number, string> = {
  401: 'Sign in to change online decks',
  403: 'You can only change your own decks',
  404: 'Deck not found',
};

/** Decks with `ids` (no items), in the order of `ids`. Missing ids are skipped. Public */
function getList(ids: number[], signal?: AbortSignal): Promise<DeckDto[]> {
  if (!ids.length) return Promise.resolve([]);
  return request(
    { url: '/deck/list', params: { ids: ids.join(',') }, signal },
    DECK_ERRORS,
  );
}

/** Deck with all items. Public */
function getFull(id: number, signal?: AbortSignal): Promise<DeckFullDto> {
  return request({ url: `/deck/full/${id}`, signal }, DECK_ERRORS);
}

/** Publishes a new deck. All items must have `id: -1`. Needs sign in */
function create(data: DeckCreateDto): Promise<DeckFullDto> {
  return request({ method: 'POST', url: '/deck/create', data }, DECK_ERRORS);
}

/** Updates the user's own deck. Needs sign in */
function update(data: DeckUpdateDto): Promise<DeckFullDto> {
  return request({ method: 'POST', url: '/deck/update', data }, DECK_ERRORS);
}

/** Makes the user's own deck public: other users can read it. Needs sign in */
function publish(id: number): Promise<DeckDto> {
  return request(
    { method: 'POST', url: '/deck/publish', data: { id } },
    DECK_ERRORS,
  );
}

/** Makes the user's own deck private: only the owner can read it. Needs sign in */
function unpublish(id: number): Promise<DeckDto> {
  return request(
    { method: 'POST', url: '/deck/unpublish', data: { id } },
    { ...DECK_ERRORS, 403: 'You can only unpublish your own decks' },
  );
}

/** Deletes the user's own deck from the server, for everyone. Needs sign in */
function remove(id: number): Promise<void> {
  return request(
    { method: 'DELETE', url: `/deck/delete/${id}` },
    { ...DECK_ERRORS, 403: 'You can only delete your own decks' },
  );
}

export const deckController = {
  getList,
  getFull,
  create,
  update,
  remove,
  publish,
  unpublish,
};
