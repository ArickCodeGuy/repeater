import type { GameDto } from '@repeater/shared';
import { withStatsDefaults } from '../utils/withStatsDefaults';
import { request } from './http';

/**
 * Online playlist `playlistId` with its deck. Needs sign in; only the owner can read it.
 * Stats get the fields older playlists don't have (see `withStatsDefaults`)
 */
async function get(playlistId: number, signal?: AbortSignal): Promise<GameDto> {
  const game = await request<GameDto>(
    { url: `/game/${playlistId}`, signal },
    {
      401: 'Sign in to play online playlists',
      404: 'Playlist not found',
    },
  );
  return { ...game, playlist: withStatsDefaults(game.playlist) };
}

export const gameController = { get };
