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

/** Creates an online playlist of the user. Needs sign in */
function create(data: PlaylistCreateDto): Promise<PlaylistFullDto> {
  return request(
    { method: 'POST', url: '/playlist/create', data },
    PLAYLIST_ERRORS,
  );
}

/** Replaces the user's online playlist, stats included. Needs sign in */
function update(data: PlaylistUpdateDto): Promise<PlaylistFullDto> {
  return request(
    { method: 'POST', url: '/playlist/update', data },
    { ...PLAYLIST_ERRORS, 404: 'Playlist not found' },
  );
}

/** Deletes the user's online playlist with its stats. Needs sign in */
function remove(id: number): Promise<void> {
  return request(
    { method: 'DELETE', url: `/playlist/delete/${id}` },
    { ...PLAYLIST_ERRORS, 404: 'Playlist not found' },
  );
}

export const playlistController = { create, update, remove };
