import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { User, UserDto } from '@repeater/shared';
import type { JwtPayload } from '../types';
import { UsersService } from '../users/users.service';
import { comparePassword } from '../utils/compare-password';
import { hashPassword } from '../utils/hash-password';
import { toUserDto } from '../utils/to-user-dto';
import type { AuthTokenDto } from './dto/auth-token.dto';
import type { CredentialsDto } from './dto/credentials.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
  ) {}

  async signUp({ username, password }: CredentialsDto): Promise<AuthTokenDto> {
    if (await this.users.findByUsername(username)) {
      throw new ConflictException('Username is already taken');
    }
    const user = await this.users.create(username, await hashPassword(password));
    return this.issueToken(user);
  }

  async signIn({ username, password }: CredentialsDto): Promise<AuthTokenDto> {
    const user = await this.users.findByUsername(username);
    if (!user || !(await comparePassword(password, user.password))) {
      throw new UnauthorizedException('Invalid username or password');
    }
    return this.issueToken(user);
  }

  async me(id: number): Promise<UserDto> {
    const user = await this.users.findById(id);
    if (!user) throw new NotFoundException('User not found');
    return toUserDto(user);
  }

  private async issueToken(user: User): Promise<AuthTokenDto> {
    const payload: JwtPayload = { sub: user.id, username: user.username };
    return { access_token: await this.jwt.signAsync(payload) };
  }
}
