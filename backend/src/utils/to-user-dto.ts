import type { User, UserDto } from '@repeater/shared';

/** Strips the password hash before sending a user to the client */
export const toUserDto = ({ id, username }: User): UserDto => ({
  id,
  username,
});
