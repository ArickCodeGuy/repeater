import { ApiProperty, OmitType } from '@nestjs/swagger';
import type { PlaylistUpdateDto as PlaylistUpdateDtoType } from '@repeater/shared';
import { Type } from 'class-transformer';
import { IsInt, IsObject, Min, ValidateNested } from 'class-validator';
import { PlaylistCreateDto } from './playlist-create.dto';
import { PlaylistStatsDto } from './playlist-stats.dto';

/** Body of `POST /api/v1/playlist/update`. The deck can't be changed */
export class PlaylistUpdateDto
  extends OmitType(PlaylistCreateDto, ['deck_id'] as const)
  implements PlaylistUpdateDtoType
{
  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  id: number;

  @ApiProperty({ type: PlaylistStatsDto })
  // `@ValidateNested` alone lets a missing `stats` through (then the database fails with 500)
  @IsObject()
  @ValidateNested()
  @Type(() => PlaylistStatsDto)
  stats: PlaylistStatsDto;
}
