/**
 * `text` cut to `maxLength` characters plus `…` when longer.
 * Counts characters, not UTF-16 units, so emoji are never split in half.
 */
export function truncate(text: string, maxLength: number): string {
  const chars = Array.from(text);
  return chars.length > maxLength
    ? chars.slice(0, maxLength).join('').trimEnd() + '…'
    : text;
}
