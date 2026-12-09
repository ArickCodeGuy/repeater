/** Saves `data` as a pretty-printed `fileName` through the browser's download */
export function downloadJson(fileName: string, data: unknown): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  // Some browsers start the download asynchronously: keep the URL alive a moment
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
