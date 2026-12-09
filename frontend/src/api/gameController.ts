import type { GameDto } from '@repeater/shared';
import { request } from './http';

/** Online playlist `playlistId` with its deck. Needs sign in; only the owner can read it */
function get(playlistId: number, signal?: AbortSignal): Promise<GameDto> {
  return request(
    { url: `/game/${playlistId}`, signal },
    {
      401: 'Sign in to play online playlists',
      404: 'Playlist not found',
    },
  );
}

export const gameController = { get };
