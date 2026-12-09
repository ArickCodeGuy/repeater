import { ApiProperty } from '@nestjs/swagger';
import type { PlaylistFullDto as PlaylistFullDtoType } from '@repeater/shared';

class PlaylistItemStatDto {
  @ApiProperty() id: number;
  @ApiProperty({ description: 'Times visited' }) total_count: number;
  @ApiProperty({ description: 'Counted as correct' }) success_count: number;
}

class PlaylistStatsDto {
  @ApiProperty({ type: [PlaylistItemStatDto] }) item_stats: PlaylistItemStatDto[];
  @ApiProperty({ description: 'Time of all finished games, ms' }) total_time: number;
  @ApiProperty({ description: 'Finished games' }) play_count: number;
}

export class PlaylistFullDto implements PlaylistFullDtoType {
  @ApiProperty() id: number;
  @ApiProperty() name: string;
  @ApiProperty() description: string;
  @ApiProperty() deck_id: number;
  @ApiProperty({ type: [Number] }) items: number[];
  @ApiProperty({ type: [Number] }) deleted_items: number[];
  @ApiProperty({ type: PlaylistStatsDto }) stats: PlaylistStatsDto;
}
