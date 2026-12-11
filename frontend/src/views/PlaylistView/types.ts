import type { PlaylistFullDto } from '@repeater/shared';

/** Route state of the playlist create page: `draft` fills it ("Create from JSON") */
export type PlaylistCreateRouteState = { draft?: PlaylistFullDto } | null;
