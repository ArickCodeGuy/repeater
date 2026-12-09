import { ApiProperty } from '@nestjs/swagger';
import { MAX_DECK_ITEMS, type PlaylistCreateDto as PlaylistCreateDtoType } from '@repeater/shared';
import { ArrayMaxSize, IsArray, IsInt, IsString, Length, MaxLength, Min } from 'class-validator';

/** Body of `POST /api/v1/playlist/create` */
export class PlaylistCreateDto implements PlaylistCreateDtoType {
  @ApiProperty({ example: 'Capitals of Europe' })
  @IsString()
  @Length(1, 200)
  name: string;

  @ApiProperty({ example: 'Only the hard ones' })
  @IsString()
  @MaxLength(2000)
  description: string;

  @ApiProperty({ example: 1, description: 'Public deck, or your own' })
  @IsInt()
  @Min(1)
  deck_id: number;

  @ApiProperty({ type: [Number], maxItems: MAX_DECK_ITEMS, description: 'Ids of deck cards' })
  @IsArray()
  @ArrayMaxSize(MAX_DECK_ITEMS)
  @IsInt({ each: true })
  items: number[];

  @ApiProperty({
    type: [Number],
    maxItems: MAX_DECK_ITEMS,
    description: 'Ids of deck cards that can not be added',
  })
  @IsArray()
  @ArrayMaxSize(MAX_DECK_ITEMS)
  @IsInt({ each: true })
  deleted_items: number[];
}
