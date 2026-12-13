import { ApiProperty } from '@nestjs/swagger';
import { MAX_DECK_ITEMS, type PlaylistFullDto } from '@repeater/shared';
import { Type } from 'class-transformer';
import { ArrayMaxSize, IsArray, IsBoolean, IsInt, Min, ValidateNested } from 'class-validator';

type Stats = PlaylistFullDto['stats'];
type ItemStat = Stats['item_stats'][number];

export class PlaylistItemStatDto implements ItemStat {
  @ApiProperty({ example: 1, description: 'Deck card id' })
  @IsInt()
  id: number;

  @ApiProperty({ example: 3, description: 'Times visited' })
  @IsInt()
  @Min(0)
  total_count: number;

  @ApiProperty({ example: 2, description: 'Counted as correct' })
  @IsInt()
  @Min(0)
  success_count: number;

  @ApiProperty({ example: true, description: 'Whether the last answer was correct' })
  @IsBoolean()
  last_play_is_success: boolean;
}

export class PlaylistStatsDto implements Stats {
  @ApiProperty({ type: [PlaylistItemStatDto], maxItems: MAX_DECK_ITEMS })
  @IsArray()
  @ArrayMaxSize(MAX_DECK_ITEMS)
  @ValidateNested({ each: true })
  @Type(() => PlaylistItemStatDto)
  item_stats: PlaylistItemStatDto[];

  @ApiProperty({ example: 60000, description: 'Time of all finished games, ms' })
  @IsInt()
  @Min(0)
  total_time: number;

  @ApiProperty({ example: 1, description: 'Finished games' })
  @IsInt()
  @Min(0)
  play_count: number;
}
