import type { DeckDto, DeckFullDto } from '@repeater/shared';

const API_PREFIX = '/api/v1/deck';

/** Failed deck request. `status` is `0` for network errors */
export class DeckApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'DeckApiError';
    this.status = status;
  }
}

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new DeckApiError(res.status, res.status === 404 ? 'Deck not found' : 'Server error');
  }
  return (await res.json()) as T;
}

/** Decks with `ids` (no items), in the order of `ids`. Missing ids are skipped. Public */
function getList(ids: number[], signal?: AbortSignal): Promise<DeckDto[]> {
  if (!ids.length) return Promise.resolve([]);
  return getJson(`${API_PREFIX}/list?ids=${ids.join(',')}`, signal);
}

/** Deck with all items. Public */
function getFull(id: number, signal?: AbortSignal): Promise<DeckFullDto> {
  return getJson(`${API_PREFIX}/full/${id}`, signal);
}

export const deckController = {
  getList,
  getFull,
};
