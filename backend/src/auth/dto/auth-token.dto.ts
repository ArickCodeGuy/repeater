import { ApiProperty } from '@nestjs/swagger';

export class AuthTokenDto {
  @ApiProperty({ description: 'JWT, send as `Authorization: Bearer <token>`' })
  access_token: string;
}
