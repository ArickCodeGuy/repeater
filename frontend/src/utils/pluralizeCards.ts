/** `"1 card"`, `"3 cards"` */
export function pluralizeCards(count: number): string {
  return `${count} card${count === 1 ? '' : 's'}`;
}
