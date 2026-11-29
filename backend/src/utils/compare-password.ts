import { compare } from 'bcryptjs';

export const comparePassword = (
  password: string,
  passwordHash: string,
): Promise<boolean> => compare(password, passwordHash);
