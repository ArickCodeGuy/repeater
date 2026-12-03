import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { DeckEntity } from './deck.entity';
import { DeckItemEntity } from './deck-item.entity';
import { DecksReadController } from './decks-read.controller';
import { DecksReadService } from './decks-read.service';
import { DecksController } from './decks.controller';
import { DecksService } from './decks.service';

@Module({
  imports: [TypeOrmModule.forFeature([DeckEntity, DeckItemEntity]), AuthModule],
  controllers: [DecksController, DecksReadController],
  providers: [DecksService, DecksReadService],
})
export class DecksModule {}
