import type { DeckFullDto } from '@repeater/shared';

export type NestedArray<T> = Array<T | NestedArray<T>>;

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
