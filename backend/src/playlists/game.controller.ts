import { Controller, Get, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import type { GameDto as GameDtoType } from '@repeater/shared';
import { AuthGuard } from '../auth/auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { JwtPayload } from '../types';
import { GameDto } from './dto/playlist-full.dto';
import { PlaylistsService } from './playlists.service';

@ApiTags('playlist')
@ApiBearerAuth()
@ApiUnauthorizedResponse()
@UseGuards(AuthGuard)
@Controller('game')
export class GameController {
  constructor(private readonly playlists: PlaylistsService) {}

  @Get(':playlist_id')
  @ApiOkResponse({ type: GameDto, description: 'Online playlist with its deck' })
  @ApiBadRequestResponse({ description: '`playlist_id` is not an integer' })
  @ApiNotFoundResponse({
    description:
      "Playlist not found or not yours, or its deck missing or another user's private deck",
  })
  get(
    @CurrentUser() user: JwtPayload,
    @Param('playlist_id', ParseIntPipe) playlistId: number,
  ): Promise<GameDtoType> {
    return this.playlists.getGame(user.sub, playlistId);
  }
}
