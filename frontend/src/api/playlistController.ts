import type {
  PlaylistCreateDto,
  PlaylistFullDto,
  PlaylistUpdateDto,
} from '@repeater/shared';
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

/** Replaces an online playlist (stats included) saved to the user's account. Needs sign in */
function update(data: PlaylistUpdateDto): Promise<PlaylistFullDto> {
  return request(
    { method: 'POST', url: '/playlist/update', data },
    { ...PLAYLIST_ERRORS, 404: 'Playlist not found in your online playlists' },
  );
}

export const playlistController = { create, update };
