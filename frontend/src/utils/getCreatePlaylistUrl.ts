import { replaceRouteParams } from '../router/replaceRouteParams';
import { NEW_ID } from './newId';

/**
 * `/playlist/-1?deck_id=…`: create mode of the playlist page for deck `deckId`.
 * `online`: the playlist is created on the server (`&online=1`), not in this browser
 */
export function getCreatePlaylistUrl(
  deckId: number,
  { online = false } = {},
): string {
  const url = `${replaceRouteParams('PLAYLIST', { id: NEW_ID })}?deck_id=${deckId}`;
  return online ? `${url}&online=1` : url;
}
