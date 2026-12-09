import { ApiProperty } from '@nestjs/swagger';
import type { DeckIdDto as DeckIdDtoType } from '@repeater/shared';
import { IsInt, Min } from 'class-validator';

/** Body of `POST /api/v1/deck/publish` and `POST /api/v1/deck/unpublish` */
export class DeckIdDto implements DeckIdDtoType {
  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  id: number;
}
