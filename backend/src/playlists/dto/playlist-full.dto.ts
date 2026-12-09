import { ApiProperty } from '@nestjs/swagger';
import type {
  GameDto as GameDtoType,
  PlaylistFullDto as PlaylistFullDtoType,
} from '@repeater/shared';
import { DeckFullDto } from '../../decks/dto/deck-full.dto';
import { PlaylistStatsDto } from './playlist-stats.dto';

export class PlaylistFullDto implements PlaylistFullDtoType {
  @ApiProperty() id: number;
  @ApiProperty() name: string;
  @ApiProperty() description: string;
  @ApiProperty() deck_id: number;
  @ApiProperty({ type: [Number] }) items: number[];
  @ApiProperty({ type: [Number] }) deleted_items: number[];
  @ApiProperty({ type: PlaylistStatsDto }) stats: PlaylistStatsDto;
}

/** Response of `GET /api/v1/game/:playlist_id` */
export class GameDto implements GameDtoType {
  @ApiProperty({ type: PlaylistFullDto }) playlist: PlaylistFullDto;
  @ApiProperty({ type: DeckFullDto }) deck: DeckFullDto;
}
