/** Characters not allowed in file names on Windows (a superset of macOS and Linux) */
const RESERVED = '\\/:*?"<>|';

/** `name` usable as a file name on Windows, macOS and Linux; `fallback` if nothing is left */
export function toFileName(name: string, fallback = 'deck'): string {
  const safe = [...name]
    .map((ch) => (ch.charCodeAt(0) < 32 || RESERVED.includes(ch) ? '_' : ch))
    .join('')
    .replace(/^[\s.]+|[\s.]+$/g, '')
    .slice(0, 100);
  return safe || fallback;
}
