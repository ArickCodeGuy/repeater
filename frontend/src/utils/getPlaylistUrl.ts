import { replaceRouteParams } from '../router/replaceRouteParams';

/** `/playlist/:id`: edit page of playlist `id`. `online`: a playlist on the server (`?online=1`) */
export function getPlaylistUrl(id: number, { online = false } = {}): string {
  const url = replaceRouteParams('PLAYLIST', { id });
  return online ? `${url}?online=1` : url;
}
