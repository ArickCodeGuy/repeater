import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { GameController } from './game.controller';
import { PlaylistEntity } from './playlist.entity';
import { PlaylistsController } from './playlists.controller';
import { PlaylistsService } from './playlists.service';

@Module({
  imports: [TypeOrmModule.forFeature([PlaylistEntity]), AuthModule],
  controllers: [PlaylistsController, GameController],
  providers: [PlaylistsService],
})
export class PlaylistsModule {}
