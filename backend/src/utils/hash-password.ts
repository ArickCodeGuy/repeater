import { hash } from 'bcryptjs';

const SALT_ROUNDS = 10;

export const hashPassword = (password: string): Promise<string> =>
  hash(password, SALT_ROUNDS);
