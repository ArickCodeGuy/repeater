/**
 * JSON value stored under `key`, or `fallback` if it is missing, unreadable or fails `isValid`.
 * Never throws: storage can be blocked by the browser or hold broken JSON.
 */
export function readStorage<T>(
  key: string,
  fallback: T,
  isValid: (value: unknown) => boolean,
): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const value: unknown = JSON.parse(raw);
    return isValid(value) ? (value as T) : fallback;
  } catch {
    return fallback;
  }
}
