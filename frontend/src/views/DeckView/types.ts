import type { DeckDraft } from '../../types';

/** Route state of the create page `/deck/-1`. `draft` fills the form (see "Create from file") */
export type DeckCreateRouteState = { draft?: DeckDraft } | null;
