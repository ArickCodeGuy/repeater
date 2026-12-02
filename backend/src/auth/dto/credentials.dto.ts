import { ApiProperty } from '@nestjs/swagger';
import { CredentialsTypeDto } from '@repeater/shared';
import { IsString, Length, Matches } from 'class-validator';

export class CredentialsDto implements CredentialsTypeDto {
  @ApiProperty({ example: 'alice', minLength: 3, maxLength: 32 })
  @IsString()
  @Length(3, 32)
  @Matches(/^[a-zA-Z0-9_.-]+$/, {
    message: 'username may contain only letters, digits, _ . -',
  })
  username: string;

  @ApiProperty({ example: 'correct-horse', minLength: 8, maxLength: 72 })
  @IsString()
  @Length(8, 72)
  password: string;
}
