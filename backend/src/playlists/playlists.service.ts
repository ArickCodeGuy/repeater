import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import type { PlaylistFullDto } from '@repeater/shared';
import { DataSource } from 'typeorm';
import { canReadDeck } from '../decks/can-read-deck';
import { DeckEntity } from '../decks/deck.entity';
import { DeckItemEntity } from '../decks/deck-item.entity';
import { assertUserPlaylistsLimit } from '../user-playlists/assert-user-playlists-limit';
import { UserPlaylistEntity } from '../user-playlists/user-playlist.entity';
import { findDuplicate } from '../utils/find-duplicate';
import type { PlaylistCreateDto } from './dto/playlist-create.dto';
import { EMPTY_PLAYLIST_STATS, PlaylistEntity } from './playlist.entity';

const toPlaylistFullDto = ({ stats, ...playlist }: PlaylistEntity): PlaylistFullDto => ({
  ...playlist,
  stats: JSON.parse(stats) as PlaylistFullDto['stats'],
});

@Injectable()
export class PlaylistsService {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  /**
   * New playlist with empty stats, saved to the user's playlists (`UserPlaylist`).
   * `404` if the deck is missing or another user's private deck,
   * `400` for cards that are repeated, in both lists, or not in the deck,
   * `409` if the user already has `MAX_USER_PLAYLISTS` playlists saved
   */
  create(userId: number, body: PlaylistCreateDto): Promise<PlaylistFullDto> {
    const { name, description, deck_id, items, deleted_items } = body;
    const all = [...items, ...deleted_items];
    const repeated = findDuplicate(all);
    if (repeated !== undefined) {
      throw new BadRequestException(
        `Card ${repeated} is repeated, or both in items and deleted_items`,
      );
    }

    return this.dataSource.transaction(async (manager) => {
      const deck = await manager.findOneBy(DeckEntity, { id: deck_id });
      if (!deck || !canReadDeck(deck, userId)) {
        throw new NotFoundException(`Deck ${deck_id} not found`);
      }
      const deckItems = await manager.find(DeckItemEntity, {
        select: { id: true },
        where: { deck_id },
      });
      const deckIds = new Set(deckItems.map((item) => item.id));
      const foreign = all.find((id) => !deckIds.has(id));
      if (foreign !== undefined) {
        throw new BadRequestException(`Card ${foreign} is not in deck ${deck_id}`);
      }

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
}
