/** Copy of `list` with `item` first and any other item with `item.id` removed */
export function putFirst<T extends { id: number }>(list: T[], item: T): T[] {
  return [item, ...list.filter((x) => x.id !== item.id)];
}
