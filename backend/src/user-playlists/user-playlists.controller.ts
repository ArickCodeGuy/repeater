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
import { UserPlaylistsService } from './user-playlists.service';

@ApiTags('user')
@ApiBearerAuth()
@ApiUnauthorizedResponse()
@ApiBadRequestResponse({ description: '`id` is not an integer' })
@UseGuards(AuthGuard)
@Controller('user-playlist')
export class UserPlaylistsController {
  constructor(private readonly userPlaylists: UserPlaylistsService) {}

  @Post(':id')
  @HttpCode(204)
  @ApiNoContentResponse({ description: 'Playlist is in your playlists (saving twice is fine)' })
  @ApiNotFoundResponse({ description: 'Playlist not found' })
  @ApiConflictResponse({ description: 'You already have 64 playlists saved' })
  add(@CurrentUser() user: JwtPayload, @Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.userPlaylists.add(user.sub, id);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse({
    description: 'Playlist removed from your playlists; the playlist itself stays',
  })
  @ApiNotFoundResponse({ description: 'Playlist is not in your playlists' })
  remove(@CurrentUser() user: JwtPayload, @Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.userPlaylists.remove(user.sub, id);
  }
}
