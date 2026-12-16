import type { DeckFullDto } from '@repeater/shared';

/** Direction of a swipe or of a wasd / arrow key */
export type Direction = 'up' | 'down' | 'left' | 'right';

/** Pointer movement since a drag started, in px (`dy` grows down) */
export type DragOffset = { dx: number; dy: number };

/** Deck fields that "Create from file" passes to the create page in the route state */
export type DeckDraft = Pick<DeckFullDto, 'name' | 'description' | 'items'>;

/**
 * File written by "Download as JSON" and read by "Create from file".
 * Card sides are `DeckItemContent` JSON objects, e.g. `{ "type": "String", "str": "Paris" }`
 */
export type DeckFile = {
  name: string;
  description: string;
  items: { question: unknown; answer: unknown }[];
};

/** One API request; `url` is relative to the API base (`/deck/full/5`) */
export type RequestConfig = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  url: string;
  /** Sent as JSON */
  data?: unknown;
  /** Added to the query string */
  params?: Record<string, string>;
  signal?: AbortSignal;
};

/** Minimal state container (`store/createStore.ts`) for the app-wide values: auth, alerts, popup */
export type Store<S> = {
  get: () => S;
  /** Replaces the state; listeners run only when it actually changed */
  set: (update: (state: S) => S) => void;
  subscribe: (listener: () => void) => () => void;
};
