import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import type { JwtPayload } from '../types';

export type MaybeAuthedRequest = Request & { user?: JwtPayload };

/**
 * Never rejects: sets `request.user` when a valid `Authorization: Bearer <jwt>` is sent.
 * A missing, invalid or expired token is treated as an anonymous request.
 */
@Injectable()
export class OptionalAuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<MaybeAuthedRequest>();
    const [scheme, token] = request.headers.authorization?.split(' ') ?? [];
    if (scheme === 'Bearer' && token) {
      try {
        request.user = await this.jwt.verifyAsync<JwtPayload>(token);
      } catch {
        request.user = undefined;
      }
    }
    return true;
  }
}
