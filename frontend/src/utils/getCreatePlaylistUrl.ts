import { replaceRouteParams } from '../router/replaceRouteParams';
import { NEW_ID } from './newId';

/** `/playlist/-1?deck_id=…`: create mode of the playlist page for deck `deckId` */
export function getCreatePlaylistUrl(deckId: number): string {
  return `${replaceRouteParams('PLAYLIST', { id: NEW_ID })}?deck_id=${deckId}`;
}
