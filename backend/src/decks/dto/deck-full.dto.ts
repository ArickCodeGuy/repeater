import { ApiProperty } from '@nestjs/swagger';
import type {
  DeckDto as DeckDtoType,
  DeckFullDto as DeckFullDtoType,
  DeckItemDto as DeckItemDtoType,
} from '@repeater/shared';

export class DeckItemDto implements DeckItemDtoType {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: '{"type":"String","str":"Capital of France?"}' })
  question: string;

  @ApiProperty({ example: '{"type":"String","str":"Paris"}' })
  answer: string;
}

export class DeckDto implements DeckDtoType {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Capitals' })
  name: string;

  @ApiProperty({ example: 'Capitals of the world' })
  description: string;

  @ApiProperty({ example: false, description: 'Readable by other users' })
  is_public: boolean;

  @ApiProperty({ example: 1, description: 'Owner' })
  user_id: number;
}

export class DeckFullDto extends DeckDto implements DeckFullDtoType {
  @ApiProperty({ type: [DeckItemDto] })
  items: DeckItemDto[];
}
