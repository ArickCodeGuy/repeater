import { ApiProperty } from '@nestjs/swagger';
import type { UserDto as UserDtoType } from '@repeater/shared';

export class UserDto implements UserDtoType {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'alice' })
  username: string;
}
