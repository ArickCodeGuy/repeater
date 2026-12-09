import {
  Body,
  Controller,
  Delete,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import type { DeckDto as DeckDtoType, DeckFullDto as DeckFullDtoType } from '@repeater/shared';
import { AuthGuard } from '../auth/auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { JwtPayload } from '../types';
import { DecksService } from './decks.service';
import { DeckCreateDto } from './dto/deck-create.dto';
import { DeckDto, DeckFullDto } from './dto/deck-full.dto';
import { DeckIdDto } from './dto/deck-id.dto';
import { DeckUpdateDto } from './dto/deck-update.dto';

@ApiTags('deck')
@ApiBearerAuth()
@ApiUnauthorizedResponse()
@UseGuards(AuthGuard)
@Controller('deck')
export class DecksController {
  constructor(private readonly decks: DecksService) {}

  @Post('create')
  @ApiCreatedResponse({ type: DeckFullDto })
  @ApiConflictResponse({ description: 'You already have 64 online decks' })
  @ApiBadRequestResponse({
    description: 'Invalid body (more than 1024 items included), or an item id other than -1',
  })
  create(@CurrentUser() user: JwtPayload, @Body() body: DeckCreateDto): Promise<DeckFullDtoType> {
    return this.decks.create(user.sub, body);
  }

  @Post('update')
  @HttpCode(200)
  @ApiOkResponse({ type: DeckFullDto })
  @ApiBadRequestResponse({
    description:
      'Invalid body, an item (in items or delete_items) not belonging to this deck, ' +
      'or the deck would have more than 1024 items',
  })
  @ApiForbiddenResponse({ description: 'Deck belongs to another user' })
  @ApiNotFoundResponse({ description: 'Deck not found' })
  update(@CurrentUser() user: JwtPayload, @Body() body: DeckUpdateDto): Promise<DeckFullDtoType> {
    return this.decks.update(user.sub, body);
  }

  @Post('publish')
  @HttpCode(200)
  @ApiOkResponse({ type: DeckDto, description: 'Deck is public: other users can read it' })
  @ApiBadRequestResponse({ description: 'Invalid body' })
  @ApiForbiddenResponse({ description: 'Deck belongs to another user' })
  @ApiNotFoundResponse({ description: 'Deck not found' })
  publish(@CurrentUser() user: JwtPayload, @Body() body: DeckIdDto): Promise<DeckDtoType> {
    return this.decks.setPublic(user.sub, body.id, true);
  }

  @Post('unpublish')
  @HttpCode(200)
  @ApiOkResponse({ type: DeckDto, description: 'Deck is private: only the owner can read it' })
  @ApiBadRequestResponse({ description: 'Invalid body' })
  @ApiForbiddenResponse({ description: 'Deck belongs to another user' })
  @ApiNotFoundResponse({ description: 'Deck not found' })
  unpublish(@CurrentUser() user: JwtPayload, @Body() body: DeckIdDto): Promise<DeckDtoType> {
    return this.decks.setPublic(user.sub, body.id, false);
  }

  @Delete('delete/:id')
  @HttpCode(204)
  @ApiNoContentResponse({ description: 'Deck and all its items deleted' })
  @ApiBadRequestResponse({ description: '`id` is not an integer' })
  @ApiForbiddenResponse({ description: 'Deck belongs to another user' })
  @ApiNotFoundResponse({ description: 'Deck not found' })
  delete(@CurrentUser() user: JwtPayload, @Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.decks.delete(user.sub, id);
  }
}
