/** Stores `value` as JSON under `key`. Returns `false` if storage is unavailable or full */
export function writeStorage(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
