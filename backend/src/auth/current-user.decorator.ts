import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { JwtPayload } from '../types';
import type { AuthedRequest } from './auth.guard';

/** JWT payload of the signed-in user. Use together with `AuthGuard`. */
export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext): JwtPayload =>
    context.switchToHttp().getRequest<AuthedRequest>().user,
);
