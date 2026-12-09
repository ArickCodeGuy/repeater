import { replaceRouteParams } from '../router/replaceRouteParams';

/** How the game orders the cards: `random` — every order equally likely; `byHardness` — least successful first */
export type ShuffleMode = 'random' | 'byHardness';

/** Value of the game page's `shuffle` query param for each mode. No param: the saved order */
export const SHUFFLE_PARAM: Record<ShuffleMode, string> = {
  random: '1',
  byHardness: '2',
};

/** `shuffle` query param -> mode, `null` for none or unknown values */
export function parseShuffleParam(value: string | null): ShuffleMode | null {
  if (value === SHUFFLE_PARAM.random) return 'random';
  if (value === SHUFFLE_PARAM.byHardness) return 'byHardness';
  return null;
}

/**
 * `/game/:id`, plays playlist `playlistId`. `online`: a playlist on the server (`online=1`),
 * not in this browser. `shuffle`: order of the cards for this game only (`shuffle=1|2`)
 */
export function getGameUrl(
  playlistId: number,
  { online = false, shuffle }: { online?: boolean; shuffle?: ShuffleMode } = {},
): string {
  const params = new URLSearchParams();
  if (online) params.set('online', '1');
  if (shuffle) params.set('shuffle', SHUFFLE_PARAM[shuffle]);
  const query = params.toString();
  const url = replaceRouteParams('GAME', { id: playlistId });
  return query ? `${url}?${query}` : url;
}
