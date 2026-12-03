/** Copy of `list` with the item that has `item.id` replaced, or `item` appended if there is none */
export function replaceById<T extends { id: number }>(list: T[], item: T): T[] {
  const index = list.findIndex((x) => x.id === item.id);
  return index === -1 ? [...list, item] : list.map((x, i) => (i === index ? item : x));
}
