import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { UserDeckEntity } from './user-deck.entity';
import { UserDecksController } from './user-decks.controller';
import { UserDecksService } from './user-decks.service';

@Module({
  imports: [TypeOrmModule.forFeature([UserDeckEntity]), AuthModule],
  controllers: [UserDecksController],
  providers: [UserDecksService],
})
export class UserDecksModule {}
