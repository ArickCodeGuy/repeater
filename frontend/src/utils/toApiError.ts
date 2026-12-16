import { HttpError } from '../api/HttpError';
import {
  ApiError,
  DEFAULT_ERROR_MESSAGES,
  SERVER_ERROR_MESSAGE,
} from '../api/ApiError';

/** `message` of a NestJS error body: a string, or a list of validation errors */
const serverMessage = (data: unknown): string | undefined => {
  const message = (data as { message?: unknown } | undefined)?.message;
  if (Array.isArray(message)) return message.map(String).join('. ');
  return typeof message === 'string' ? message : undefined;
};

/**
 * Any request error -> `ApiError` with a user-facing message.
 * `messages` override the defaults by status. For `400` and `409` without an override
 * the server's own message is used (e.g. "password must be longer...", a limit reached).
 */
export function toApiError(
  err: unknown,
  messages: Record<number, string> = {},
): ApiError {
  if (err instanceof ApiError) return err;
  // Not an HTTP response: no connection, CORS, an aborted request
  if (!(err instanceof HttpError)) {
    return new ApiError(0, messages[0] ?? DEFAULT_ERROR_MESSAGES[0]);
  }

  const { status, data } = err;
  const fromServer =
    status === 400 || status === 409 ? serverMessage(data) : undefined;
  const message =
    messages[status] ??
    fromServer ??
    DEFAULT_ERROR_MESSAGES[status] ??
    SERVER_ERROR_MESSAGE;
  return new ApiError(status, message);
}
