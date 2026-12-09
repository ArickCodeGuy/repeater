import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { GameController } from './game.controller';
import { PlaylistsController } from './playlists.controller';
import { PlaylistsService } from './playlists.service';

@Module({
  imports: [AuthModule],
  controllers: [PlaylistsController, GameController],
  providers: [PlaylistsService],
})
export class PlaylistsModule {}
