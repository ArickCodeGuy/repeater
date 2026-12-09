import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import type { GameDto, PlaylistFullDto } from '@repeater/shared';
import { DataSource } from 'typeorm';
import { assertPlaylistsLimit } from './assert-playlists-limit';
import type { PlaylistCreateDto } from './dto/playlist-create.dto';
import type { PlaylistUpdateDto } from './dto/playlist-update.dto';
import { findOwnPlaylist } from './find-own-playlist';
import { assertPlaylistCards, findPlaylistDeck } from './find-playlist-deck';
import { EMPTY_PLAYLIST_STATS, PlaylistEntity } from './playlist.entity';

const toPlaylistFullDto = ({
  id,
  name,
  description,
  deck_id,
  items,
  deleted_items,
  stats,
}: PlaylistEntity): PlaylistFullDto => ({
  id,
  name,
  description,
  deck_id,
  items,
  deleted_items,
  stats: JSON.parse(stats) as PlaylistFullDto['stats'],
});

/**
 * Online playlists. Each belongs to one user (`user_id`), who alone can read, update and delete it;
 * its deck must be public or the user's own
 */
@Injectable()
export class PlaylistsService {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  /**
   * New playlist of the user, with empty stats.
   * `404` if the deck is missing or another user's private deck,
   * `400` for cards that are repeated, in both lists, or not in the deck,
   * `409` if the user already has `MAX_USER_PLAYLISTS` playlists
   */
  create(userId: number, body: PlaylistCreateDto): Promise<PlaylistFullDto> {
    const { name, description, deck_id, items, deleted_items } = body;

    return this.dataSource.transaction(async (manager) => {
      const deck = await findPlaylistDeck(manager, userId, deck_id);
      assertPlaylistCards(deck, items, deleted_items);
      await assertPlaylistsLimit(manager, userId);
      const playlist = await manager.save(
        manager.create(PlaylistEntity, {
          user_id: userId,
          name,
          description,
          deck_id,
          items,
          deleted_items,
          stats: EMPTY_PLAYLIST_STATS,
        }),
      );
      return toPlaylistFullDto(playlist);
    });
  }

  /**
   * Replaces everything but the deck, stats included.
   * `404` if the playlist is not the user's, or its deck can't be read; `400` for cards as in `create`
   */
  update(userId: number, body: PlaylistUpdateDto): Promise<PlaylistFullDto> {
    const { id, name, description, items, deleted_items, stats } = body;

    return this.dataSource.transaction(async (manager) => {
      const playlist = await findOwnPlaylist(manager, userId, id, { lock: true });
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

  /** Deletes the user's playlist with its stats. `404` if it is not the user's */
  async remove(userId: number, id: number): Promise<void> {
    const { affected } = await this.dataSource.manager.delete(PlaylistEntity, {
      id,
      user_id: userId,
    });
    if (!affected) throw new NotFoundException(`Playlist ${id} not found`);
  }

  /** Playlist with its deck, to play or edit it. `404` as in `update` */
  async getGame(userId: number, playlistId: number): Promise<GameDto> {
    const manager = this.dataSource.manager;
    const playlist = await findOwnPlaylist(manager, userId, playlistId);
    const deck = await findPlaylistDeck(manager, userId, playlist.deck_id);
    return { playlist: toPlaylistFullDto(playlist), deck };
  }
}
