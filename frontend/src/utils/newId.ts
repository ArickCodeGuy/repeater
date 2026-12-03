/** `id` in `/deck/:id` and `/playlist/:id` that opens the page in create mode */
export const NEW_ID = -1;

export function isNewId(id: string | number | undefined): boolean {
  return String(id) === String(NEW_ID);
}
