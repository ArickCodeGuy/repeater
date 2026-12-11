import type { PlaylistFullDto } from '@repeater/shared';

/** Route state of the playlist create page: `draft` fills it ("Create from JSON") */
export type PlaylistCreateRouteState = {
  draft?: PlaylistFullDto;
  /**
   * Keep the draft's cards and stats as they are, even ids the deck doesn't have
   * (the deck was changed on the create page). Otherwise cards not in the deck are dropped
   */
  keepCards?: boolean;
} | null;
