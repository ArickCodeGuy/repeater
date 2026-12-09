import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { DecksModule } from './decks/decks.module';
import { PingController } from './ping/ping.controller';
import { PlaylistsModule } from './playlists/playlists.module';
import { UserDecksModule } from './user-decks/user-decks.module';
import { UserInfoModule } from './user-info/user-info.module';
import { UserPlaylistsModule } from './user-playlists/user-playlists.module';
import type { Env } from './types';
import { getDbConfig } from './utils/get-db-config';
import { validateEnv } from './utils/validate-env';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validate: validateEnv }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<Env, true>) => getDbConfig(config),
    }),
    AuthModule,
    DecksModule,
    UserDecksModule,
    PlaylistsModule,
    UserPlaylistsModule,
    UserInfoModule,
  ],
  controllers: [PingController],
})
export class AppModule {}
