import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { JwtPayload } from '../types';
import type { MaybeAuthedRequest } from './optional-auth.guard';

/** JWT payload of the signed-in user, `undefined` if anonymous. Use with `OptionalAuthGuard`. */
export const OptionalUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext): JwtPayload | undefined =>
    context.switchToHttp().getRequest<MaybeAuthedRequest>().user,
);
