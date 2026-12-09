import type {
  DeckCreateDto,
  DeckDto,
  DeckFullDto,
  DeckUpdateDto,
} from '@repeater/shared';
import { request } from './http';

const DECK_ERRORS: Record<number, string> = {
  401: 'Sign in to publish decks',
  403: 'You can only publish your own decks',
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
};
