/** Failed API request. `message` is ready to show to the user */
export class ApiError extends Error {
  /** HTTP status, `0` when the server could not be reached */
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/** Messages by HTTP status, used when a request doesn't give its own */
export const DEFAULT_ERROR_MESSAGES: Record<number, string> = {
  0: 'Could not reach the server',
  400: 'The request is not valid',
  401: 'Sign in to continue',
  403: 'You are not allowed to do this',
  404: 'Not found',
  409: 'Already exists',
};

export const SERVER_ERROR_MESSAGE = 'Server error, try again later';
