import { Controller, Delete, HttpCode, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiConflictResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { JwtPayload } from '../types';
import { UserDecksService } from './user-decks.service';

@ApiTags('user')
@ApiBearerAuth()
@ApiUnauthorizedResponse()
@ApiBadRequestResponse({ description: '`id` is not an integer' })
@UseGuards(AuthGuard)
@Controller('user-deck')
export class UserDecksController {
  constructor(private readonly userDecks: UserDecksService) {}

  @Post(':id')
  @HttpCode(204)
  @ApiNoContentResponse({ description: 'Deck is in your decks (saving twice is fine)' })
  @ApiNotFoundResponse({ description: "Deck not found, or another user's private deck" })
  @ApiConflictResponse({ description: 'You already have 64 online decks' })
  add(@CurrentUser() user: JwtPayload, @Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.userDecks.add(user.sub, id);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse({ description: 'Deck removed from your decks; the deck itself stays' })
  @ApiNotFoundResponse({ description: 'Deck is not in your decks' })
  remove(@CurrentUser() user: JwtPayload, @Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.userDecks.remove(user.sub, id);
  }
}
