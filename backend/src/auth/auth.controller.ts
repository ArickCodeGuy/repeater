import { Body, Controller, Get, HttpCode, Post, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiConflictResponse,
  ApiOkResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import type { AuthResponse } from '@repeater/shared';
import type { JwtPayload } from '../types';
import { AuthGuard } from './auth.guard';
import { AuthService } from './auth.service';
import { CurrentUser } from './current-user.decorator';
import { AuthResponseDto } from './dto/auth-response.dto';
import { CredentialsDto } from './dto/credentials.dto';
import { UserDto } from './dto/user.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('sign-up')
  @ApiOkResponse({ type: AuthResponseDto })
  @ApiConflictResponse({ description: 'Username is already taken' })
  signUp(@Body() body: CredentialsDto): Promise<AuthResponse> {
    return this.auth.signUp(body);
  }

  @Post('sign-in')
  @HttpCode(200)
  @ApiOkResponse({ type: AuthResponseDto })
  @ApiUnauthorizedResponse({ description: 'Invalid username or password' })
  signIn(@Body() body: CredentialsDto): Promise<AuthResponse> {
    return this.auth.signIn(body);
  }

  @Get('me')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOkResponse({ type: UserDto })
  @ApiUnauthorizedResponse()
  me(@CurrentUser() user: JwtPayload): Promise<UserDto> {
    return this.auth.me(user.sub);
  }
}
