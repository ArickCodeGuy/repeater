import { ApiProperty } from '@nestjs/swagger';
import type { AuthResponse } from '@repeater/shared';

export class AuthResponseDto implements AuthResponse {
  @ApiProperty({ description: 'JWT, send as `Authorization: Bearer <token>`' })
  token: string;
}
