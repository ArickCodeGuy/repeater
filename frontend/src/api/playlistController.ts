import type { PlaylistCreateDto, PlaylistFullDto } from '@repeater/shared';
import { request } from './http';

const PLAYLIST_ERRORS: Record<number, string> = {
  401: 'Sign in to create online playlists',
  404: 'Deck not found',
};

/** Creates an online playlist, saved to the user's online playlists. Needs sign in */
function create(data: PlaylistCreateDto): Promise<PlaylistFullDto> {
  return request(
    { method: 'POST', url: '/playlist/create', data },
    PLAYLIST_ERRORS,
  );
}

export const playlistController = { create };
