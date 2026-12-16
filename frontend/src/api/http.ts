import { getApiBaseUrl } from '../utils/getApiBaseUrl';
import { toApiError } from '../utils/toApiError';
import { HttpError } from './HttpError';
import type { RequestConfig } from '../types';

/**
 * Where the JWT is read from, and what to do when the server rejects it.
 * Set by `store/store.ts` (not imported here: the store imports `api/`)
 */
let getToken: () => string | null = () => null;
let onUnauthorized: () => void = () => {};

export function setTokenSource(getter: () => string | null): void {
  getToken = getter;
}

export function setUnauthorizedHandler(handler: () => void): void {
  onUnauthorized = handler;
}

/**
 * `VITE_API_URL`: the backend's origin when the site is served elsewhere (GitHub Pages);
 * unset, the same origin (the dev server proxies `/api`)
 */
const BASE_URL = getApiBaseUrl();

const toUrl = ({ url, params }: RequestConfig) => {
  const query = params ? `?${new URLSearchParams(params)}` : '';
  return `${BASE_URL}${url}${query}`;
};

/** JSON body, the text if it isn't JSON, `undefined` if empty (`204`) */
async function readBody(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return undefined;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

/** Sends `config` signed with the JWT while logged in; rejects with `HttpError` on non-2xx */
async function send(config: RequestConfig): Promise<unknown> {
  const token = getToken();
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (config.data !== undefined) headers['Content-Type'] = 'application/json';

  const response = await fetch(toUrl(config), {
    method: config.method ?? 'GET',
    headers,
    body: config.data === undefined ? undefined : JSON.stringify(config.data),
    signal: config.signal,
  });
  const body = await readBody(response);
  if (response.ok) return body;

  // A rejected token (expired, secret changed) logs the user out.
  // A 401 without a token (e.g. wrong password on sign in) is left to the caller
  if (response.status === 401 && token) onUnauthorized();
  throw new HttpError(response.status, body);
}

/**
 * Sends `config`, resolves with the response body.
 * Rejects with `ApiError`; `messages` override its message by status
 */
export async function request<T>(
  config: RequestConfig,
  messages?: Record<number, string>,
): Promise<T> {
  try {
    return (await send(config)) as T;
  } catch (err) {
    throw toApiError(err, messages);
  }
}
