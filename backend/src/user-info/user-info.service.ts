import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import type { Deck, Playlist, UserInfoDto } from '@repeater/shared';
import { DataSource } from 'typeorm';
import { DeckEntity } from '../decks/deck.entity';
import { PlaylistEntity } from '../playlists/playlist.entity';
import { UserDeckEntity } from '../user-decks/user-deck.entity';
import { UserPlaylistEntity } from '../user-playlists/user-playlist.entity';

@Injectable()
export class UserInfoService {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  /**
   * Decks and playlists saved to the account. A saved deck that its owner
   * made private since is left out (the link stays, it's back once public again)
   */
  async get(userId: number): Promise<UserInfoDto> {
    const manager = this.dataSource.manager;
    const [decks, playlists] = await Promise.all([
      manager
        .createQueryBuilder(DeckEntity, 'deck')
        .innerJoin(UserDeckEntity, 'ud', 'ud.deck_id = deck.id AND ud.user_id = :userId', {
          userId,
        })
        .where('(deck.is_public OR deck.user_id = :userId)', { userId })
        .orderBy('deck.id', 'ASC')
        .getMany(),
      manager
        .createQueryBuilder(PlaylistEntity, 'playlist')
        .innerJoin(
          UserPlaylistEntity,
          'up',
          'up.playlist_id = playlist.id AND up.user_id = :userId',
          { userId },
        )
        .orderBy('playlist.id', 'ASC')
        .getMany(),
    ]);

    return {
      decks: decks.map(({ id, name, description, is_public, user_id }): Deck => ({
        id,
        name,
        description,
        is_public,
        user_id,
      })),
      playlists: playlists.map(
        ({ id, name, description, deck_id, items, deleted_items, stats }): Playlist => ({
          id,
          name,
          description,
          deck_id,
          items,
          deleted_items,
          stats,
        }),
      ),
    };
  }
}
