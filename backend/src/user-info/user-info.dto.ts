import { ApiProperty } from '@nestjs/swagger';
import type { Deck, Playlist, UserInfoDto as UserInfoDtoType } from '@repeater/shared';

export class UserInfoDeck implements Deck {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Capitals' })
  name: string;

  @ApiProperty({ example: 'Capitals of the world' })
  description: string;

  @ApiProperty({ example: false })
  is_public: boolean;

  @ApiProperty({ example: 1, description: 'Owner' })
  user_id: number;
}

export class UserInfoPlaylist implements Playlist {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Capitals' })
  name: string;

  @ApiProperty({ example: '' })
  description: string;

  @ApiProperty({ example: 1 })
  deck_id: number;

  @ApiProperty({ type: [Number], example: [1, 2] })
  items: number[];

  @ApiProperty({ type: [Number], example: [3] })
  deleted_items: number[];

  @ApiProperty({
    example: '{"item_stats":[{"id":1,"total_count":3,"success_count":2}]}',
    description: 'JSON string of `PlaylistDto["stats"]`',
  })
  stats: string;
}

export class UserInfoDto implements UserInfoDtoType {
  @ApiProperty({ type: [UserInfoDeck], description: 'Saved decks you can read, by id' })
  decks: UserInfoDeck[];

  @ApiProperty({ type: [UserInfoPlaylist], description: 'Saved playlists, by id' })
  playlists: UserInfoPlaylist[];
}
