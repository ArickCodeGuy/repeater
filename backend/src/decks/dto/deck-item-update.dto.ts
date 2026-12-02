import { ApiProperty } from '@nestjs/swagger';
import { NEW_DECK_ITEM_ID, type DeckItemDto } from '@repeater/shared';
import { IsInt, IsJSON, MaxLength, Min } from 'class-validator';

const CONTENT_EXAMPLE = '{"type":"String","str":"Hello"}';

export class DeckItemUpdateDto implements DeckItemDto {
  @ApiProperty({ example: NEW_DECK_ITEM_ID, description: '`-1` creates the item' })
  @IsInt()
  @Min(NEW_DECK_ITEM_ID)
  id: number;

  @ApiProperty({ example: CONTENT_EXAMPLE, description: 'Serialized `DeckItemContent`' })
  @IsJSON()
  @MaxLength(10_000)
  question: string;

  @ApiProperty({ example: CONTENT_EXAMPLE, description: 'Serialized `DeckItemContent`' })
  @IsJSON()
  @MaxLength(10_000)
  answer: string;
}
