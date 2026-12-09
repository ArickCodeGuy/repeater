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
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import type { PlaylistFullDto as PlaylistFullDtoType } from '@repeater/shared';
import { AuthGuard } from '../auth/auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { JwtPayload } from '../types';
import { PlaylistCreateDto } from './dto/playlist-create.dto';
import { PlaylistFullDto } from './dto/playlist-full.dto';
import { PlaylistUpdateDto } from './dto/playlist-update.dto';
import { PlaylistsService } from './playlists.service';

@ApiTags('playlist')
@ApiBearerAuth()
@ApiUnauthorizedResponse()
@UseGuards(AuthGuard)
@Controller('playlist')
export class PlaylistsController {
  constructor(private readonly playlists: PlaylistsService) {}

  @Post('create')
  @ApiCreatedResponse({
    type: PlaylistFullDto,
    description: 'New playlist of yours',
  })
  @ApiBadRequestResponse({ description: 'Cards repeated, in both lists, or not in the deck' })
  @ApiNotFoundResponse({ description: "Deck not found, or another user's private deck" })
  @ApiConflictResponse({ description: 'You already have 64 playlists saved' })
  create(
    @CurrentUser() user: JwtPayload,
    @Body() body: PlaylistCreateDto,
  ): Promise<PlaylistFullDtoType> {
    return this.playlists.create(user.sub, body);
  }

  @Post('update')
  @HttpCode(200)
  @ApiOkResponse({ type: PlaylistFullDto, description: 'Updated playlist, stats included' })
  @ApiBadRequestResponse({ description: 'Cards repeated, in both lists, or not in the deck' })
  @ApiNotFoundResponse({
    description:
      "Playlist not found or not yours, or its deck missing or another user's private deck",
  })
  update(
    @CurrentUser() user: JwtPayload,
    @Body() body: PlaylistUpdateDto,
  ): Promise<PlaylistFullDtoType> {
    return this.playlists.update(user.sub, body);
  }

  @Delete('delete/:id')
  @HttpCode(204)
  @ApiNoContentResponse({ description: 'Playlist deleted with its stats' })
  @ApiBadRequestResponse({ description: '`id` is not an integer' })
  @ApiNotFoundResponse({ description: 'Playlist not found, or not yours' })
  remove(@CurrentUser() user: JwtPayload, @Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.playlists.remove(user.sub, id);
  }
}
