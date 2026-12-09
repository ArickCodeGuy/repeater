/**
 * Base URL of API requests: `VITE_API_URL` (the backend's origin, e.g. `https://api.example.com`)
 * + `/api/v1`, or just `/api/v1` on the site's own origin when it is unset
 */
export function getApiBaseUrl(
  apiUrl: string | undefined = import.meta.env.VITE_API_URL,
): string {
  return `${(apiUrl ?? '').trim().replace(/\/+$/, '')}/api/v1`;
}
