import type { DeckDraft } from '../../types';

/**
 * Route state of the create page `/deck/-1`. `draft` fills the form (see "Create from file");
 * `online` creates the deck on the server instead of in this browser
 */
export type DeckCreateRouteState = {
  draft?: DeckDraft;
  online?: boolean;
} | null;
