import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import type { GameDto, PlaylistFullDto } from '@repeater/shared';
import { DataSource } from 'typeorm';
import { assertUserPlaylistsLimit } from '../user-playlists/assert-user-playlists-limit';
import { UserPlaylistEntity } from '../user-playlists/user-playlist.entity';
import type { PlaylistCreateDto } from './dto/playlist-create.dto';
import type { PlaylistUpdateDto } from './dto/playlist-update.dto';
import { assertPlaylistCards, findPlaylistDeck } from './find-playlist-deck';
import { findSavedPlaylist } from './find-saved-playlist';
import { EMPTY_PLAYLIST_STATS, PlaylistEntity } from './playlist.entity';

const toPlaylistFullDto = ({ stats, ...playlist }: PlaylistEntity): PlaylistFullDto => ({
  ...playlist,
  stats: JSON.parse(stats) as PlaylistFullDto['stats'],
});

/**
 * Online playlists. Any user who saved a playlist (`UserPlaylist`) can read and update it;
 * its deck must be public or the user's own
 */
@Injectable()
export class PlaylistsService {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  /**
   * New playlist with empty stats, saved to the user's playlists.
   * `404` if the deck is missing or another user's private deck,
   * `400` for cards that are repeated, in both lists, or not in the deck,
   * `409` if the user already has `MAX_USER_PLAYLISTS` playlists saved
   */
  create(userId: number, body: PlaylistCreateDto): Promise<PlaylistFullDto> {
    const { name, description, deck_id, items, deleted_items } = body;

    return this.dataSource.transaction(async (manager) => {
      const deck = await findPlaylistDeck(manager, userId, deck_id);
      assertPlaylistCards(deck, items, deleted_items);

      // The new playlist is saved to the user's playlists: refuse before creating it
      await assertUserPlaylistsLimit(manager, userId);
      const playlist = await manager.save(
        manager.create(PlaylistEntity, {
          name,
          description,
          deck_id,
          items,
          deleted_items,
          stats: EMPTY_PLAYLIST_STATS,
        }),
      );
      await manager.insert(UserPlaylistEntity, { user_id: userId, playlist_id: playlist.id });
      return toPlaylistFullDto(playlist);
    });
  }

  /**
   * Replaces everything but the deck, stats included.
   * `404` if the playlist is not in the user's playlists, or its deck can't be read;
   * `400` for cards as in `create`
   */
  update(userId: number, body: PlaylistUpdateDto): Promise<PlaylistFullDto> {
    const { id, name, description, items, deleted_items, stats } = body;

    return this.dataSource.transaction(async (manager) => {
      const playlist = await findSavedPlaylist(manager, userId, id, { lock: true });
      const deck = await findPlaylistDeck(manager, userId, playlist.deck_id);
      assertPlaylistCards(deck, items, deleted_items);

      Object.assign(playlist, {
        name,
        description,
        items,
        deleted_items,
        stats: JSON.stringify(stats),
      });
      return toPlaylistFullDto(await manager.save(playlist));
    });
  }

  /** Playlist with its deck, to play it. `404` as in `update` */
  async getGame(userId: number, playlistId: number): Promise<GameDto> {
    const manager = this.dataSource.manager;
    const playlist = await findSavedPlaylist(manager, userId, playlistId);
    const deck = await findPlaylistDeck(manager, userId, playlist.deck_id);
    return { playlist: toPlaylistFullDto(playlist), deck };
  }
}
