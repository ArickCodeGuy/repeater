import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { PlaylistEntity } from '../playlists/playlist.entity';
import { UserPlaylistEntity } from './user-playlist.entity';
import { UserPlaylistsController } from './user-playlists.controller';
import { UserPlaylistsService } from './user-playlists.service';

@Module({
  imports: [TypeOrmModule.forFeature([PlaylistEntity, UserPlaylistEntity]), AuthModule],
  controllers: [UserPlaylistsController],
  providers: [UserPlaylistsService],
})
export class UserPlaylistsModule {}
