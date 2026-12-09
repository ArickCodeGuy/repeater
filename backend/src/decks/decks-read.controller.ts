import { Controller, Get, Param, ParseIntPipe, Query, UseGuards } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiTags,
} from '@nestjs/swagger';
import type { DeckDto as DeckDtoType, DeckFullDto as DeckFullDtoType } from '@repeater/shared';
import { OptionalAuthGuard } from '../auth/optional-auth.guard';
import { OptionalUser } from '../auth/optional-user.decorator';
import type { JwtPayload } from '../types';
import { DecksReadService } from './decks-read.service';
import { DeckDto, DeckFullDto } from './dto/deck-full.dto';
import { DeckListQueryDto } from './dto/deck-list-query.dto';

/**
 * Public decks can be downloaded without signing in.
 * Private decks only by their owner (with a bearer token)
 */
@ApiTags('deck')
@ApiBearerAuth()
@UseGuards(OptionalAuthGuard)
@Controller('deck')
export class DecksReadController {
  constructor(private readonly decks: DecksReadService) {}

  @Get('full/:id')
  @ApiOkResponse({ type: DeckFullDto, description: 'Deck with all its items' })
  @ApiBadRequestResponse({ description: '`id` is not an integer' })
  @ApiNotFoundResponse({ description: "Deck not found, or another user's private deck" })
  getFull(
    @OptionalUser() user: JwtPayload | undefined,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<DeckFullDtoType> {
    return this.decks.getFull(id, user?.sub);
  }

  @Get('list')
  @ApiOkResponse({
    type: [DeckDto],
    description:
      "Decks in the order of `ids`, without items. Missing ids and others' private decks are skipped",
  })
  @ApiBadRequestResponse({ description: '`ids` missing, not integers, or too many' })
  list(
    @OptionalUser() user: JwtPayload | undefined,
    @Query() query: DeckListQueryDto,
  ): Promise<DeckDtoType[]> {
    return this.decks.list(query.ids, user?.sub);
  }
}
