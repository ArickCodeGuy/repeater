import { ApiProperty } from '@nestjs/swagger';
import { MAX_DECK_ITEMS, type DeckUpdateDto as DeckUpdateDtoType } from '@repeater/shared';
import { ArrayMaxSize, IsArray, IsInt, Min } from 'class-validator';
import { IsOptionalNotNull } from '../../utils/is-optional-not-null';
import { DeckCreateDto } from './deck-create.dto';

/**
 * Items with `id === -1` are created, others are updated
 * and must belong to this deck. Items not listed are left unchanged.
 * `delete_items` must belong to this deck and can't also be in `items`.
 */
export class DeckUpdateDto extends DeckCreateDto implements DeckUpdateDtoType {
  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  id: number;

  @ApiProperty({
    type: [Number],
    required: false,
    example: [2, 3],
    description: 'Ids of items to delete',
  })
  @IsOptionalNotNull()
  @IsArray()
  @ArrayMaxSize(MAX_DECK_ITEMS)
  @IsInt({ each: true })
  @Min(1, { each: true })
  delete_items?: number[];
}
