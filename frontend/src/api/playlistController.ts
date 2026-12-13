import type {
  PlaylistCreateDto,
  PlaylistFullDto,
  PlaylistUpdateDto,
} from '@repeater/shared';
import { withStatsDefaults } from '../utils/withStatsDefaults';
import { request } from './http';

const PLAYLIST_ERRORS: Record<number, string> = {
  401: 'Sign in to create online playlists',
  404: 'Deck not found',
};

/** Creates an online playlist of the user. Needs sign in */
async function create(data: PlaylistCreateDto): Promise<PlaylistFullDto> {
  const created = await request<PlaylistFullDto>(
    { method: 'POST', url: '/playlist/create', data },
    PLAYLIST_ERRORS,
  );
  return withStatsDefaults(created);
}

/** Replaces the user's online playlist, stats included. Needs sign in */
async function update(data: PlaylistUpdateDto): Promise<PlaylistFullDto> {
  const updated = await request<PlaylistFullDto>(
    { method: 'POST', url: '/playlist/update', data },
    { ...PLAYLIST_ERRORS, 404: 'Playlist not found' },
  );
  return withStatsDefaults(updated);
}

/** Deletes the user's online playlist with its stats. Needs sign in */
function remove(id: number): Promise<void> {
  return request(
    { method: 'DELETE', url: `/playlist/delete/${id}` },
    { ...PLAYLIST_ERRORS, 404: 'Playlist not found' },
  );
}

export const playlistController = { create, update, remove };
