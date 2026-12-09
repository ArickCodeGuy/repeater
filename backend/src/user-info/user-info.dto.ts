import { ApiProperty } from '@nestjs/swagger';
import type {
  PlaylistDto as PlaylistDtoType,
  UserInfoDto as UserInfoDtoType,
} from '@repeater/shared';
import { DeckDto } from '../decks/dto/deck-full.dto';

export class PlaylistDto implements PlaylistDtoType {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Capitals' })
  name: string;

  @ApiProperty({ example: '' })
  description: string;
}

export class UserInfoDto implements UserInfoDtoType {
  @ApiProperty({ type: [DeckDto], description: 'Saved decks you can read, by id. No items' })
  decks: DeckDto[];

  @ApiProperty({ type: [PlaylistDto], description: 'Saved playlists, by id. No items or stats' })
  playlists: PlaylistDto[];
}
