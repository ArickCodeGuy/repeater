import axios, { type AxiosRequestConfig } from 'axios';
import { getApiBaseUrl } from '../utils/getApiBaseUrl';
import { toApiError } from '../utils/toApiError';

/**
 * Where the JWT is read from, and what to do when the server rejects it.
 * Set by `store.ts` (not imported here: the store imports the API modules)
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
 * All API requests go through this instance. `VITE_API_URL`: the backend's origin when the site is
 * served elsewhere (GitHub Pages); unset, the same origin (the dev server proxies `/api`)
 */
export const http = axios.create({ baseURL: getApiBaseUrl() });

// Signs every request while logged in
http.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// A rejected token (expired, secret changed) logs the user out.
// A 401 without a token (e.g. wrong password on sign in) is left to the caller
http.interceptors.response.use(undefined, (err: unknown) => {
  const sentToken = axios.isAxiosError(err) && err.config?.headers?.Authorization;
  if (axios.isAxiosError(err) && err.response?.status === 401 && sentToken) onUnauthorized();
  return Promise.reject(err);
});

/**
 * Sends `config`, resolves with the response body.
 * Rejects with `ApiError`; `messages` override its message by status
 */
export async function request<T>(
  config: AxiosRequestConfig,
  messages?: Record<number, string>,
): Promise<T> {
  try {
    return (await http.request<T>(config)).data;
  } catch (err) {
    throw toApiError(err, messages);
  }
}
