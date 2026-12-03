import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiBadRequestResponse, ApiNotFoundResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import type { DeckDto as DeckDtoType, DeckFullDto as DeckFullDtoType } from '@repeater/shared';
import { DecksReadService } from './decks-read.service';
import { DeckDto, DeckFullDto } from './dto/deck-full.dto';
import { DeckListQueryDto } from './dto/deck-list-query.dto';

/** Public: decks can be downloaded without signing in */
@ApiTags('deck')
@Controller('deck')
export class DecksReadController {
  constructor(private readonly decks: DecksReadService) {}

  @Get('full/:id')
  @ApiOkResponse({ type: DeckFullDto, description: 'Deck with all its items' })
  @ApiBadRequestResponse({ description: '`id` is not an integer' })
  @ApiNotFoundResponse({ description: 'Deck not found' })
  getFull(@Param('id', ParseIntPipe) id: number): Promise<DeckFullDtoType> {
    return this.decks.getFull(id);
  }

  @Get('list')
  @ApiOkResponse({
    type: [DeckDto],
    description: 'Decks in the order of `ids`, without items. Missing ids are skipped',
  })
  @ApiBadRequestResponse({ description: '`ids` missing, not integers, or too many' })
  list(@Query() query: DeckListQueryDto): Promise<DeckDtoType[]> {
    return this.decks.list(query.ids);
  }
}
