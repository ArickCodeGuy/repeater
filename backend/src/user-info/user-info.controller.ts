import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger';
import type { UserInfoDto as UserInfoDtoType } from '@repeater/shared';
import { AuthGuard } from '../auth/auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { JwtPayload } from '../types';
import { UserInfoDto } from './user-info.dto';
import { UserInfoService } from './user-info.service';

@ApiTags('user')
@ApiBearerAuth()
@ApiUnauthorizedResponse()
@UseGuards(AuthGuard)
@Controller('user')
export class UserInfoController {
  constructor(private readonly userInfo: UserInfoService) {}

  @Get('info')
  @ApiOkResponse({ type: UserInfoDto, description: 'Decks and playlists saved to your account' })
  info(@CurrentUser() user: JwtPayload): Promise<UserInfoDtoType> {
    return this.userInfo.get(user.sub);
  }
}
