const pad = (n: number) => String(n).padStart(2, '0');

/** `ms` as `"hh:mm:ss"`, e.g. `"00:03:07"`. Hours keep counting past 99 */
export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  return `${pad(hours)}:${pad(minutes)}:${pad(total % 60)}`;
}
