/** Response with a non-2xx status. `toApiError` turns it into an `ApiError` for the UI */
export class HttpError extends Error {
  readonly status: number;
  /** Parsed JSON body, or the text if it isn't JSON */
  readonly data: unknown;

  constructor(status: number, data: unknown) {
    super(`Request failed with status ${status}`);
    this.name = 'HttpError';
    this.status = status;
    this.data = data;
  }
}
