import { ApiProperty } from '@nestjs/swagger';
import type { DeckCreateDto as DeckCreateDtoType } from '@repeater/shared';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { DeckItemUpdateDto } from './deck-item-update.dto';

export class DeckCreateDto implements DeckCreateDtoType {
  @ApiProperty({ example: 'Capitals' })
  @IsString()
  @Length(1, 200)
  name: string;

  @ApiProperty({ example: 'Capitals of the world' })
  @IsString()
  @MaxLength(2000)
  description: string;

  @ApiProperty({ type: [DeckItemUpdateDto], required: false })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(5000)
  @ValidateNested({ each: true })
  @Type(() => DeckItemUpdateDto)
  items?: DeckItemUpdateDto[];
}
