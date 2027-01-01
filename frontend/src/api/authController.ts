import type { AuthResponse, CredentialsTypeDto } from '@repeater/shared';
import { request } from './http';

const AUTH_ERRORS: Record<number, string> = {
  401: 'Wrong username or password',
  409: 'This username is already taken',
};

export function createAuthData(): CredentialsTypeDto {
  return {
    username: '',
    password: '',
  };
}

async function requestToken(
  url: string,
  data: CredentialsTypeDto,
): Promise<string> {
  const { token } = await request<AuthResponse>(
    { method: 'POST', url, data },
    AUTH_ERRORS,
  );
  return token;
}

/** Logs in and returns the JWT. Dispatch `loggedIn` with it. Throws `ApiError` */
function login(data: CredentialsTypeDto): Promise<string> {
  return requestToken('/auth/sign-in', data);
}

/** Creates the user and returns the JWT. Dispatch `loggedIn` with it. Throws `ApiError` */
function register(data: CredentialsTypeDto): Promise<string> {
  return requestToken('/auth/sign-up', data);
}

export const authController = {
  register,
  login,
};
