import { DeckItemContentString, type DeckItemContent } from '@repeater/shared';

/** Short plain-text form of `content`, e.g. for table cells. Non-text content shows its type */
export function deckItemContentToText(content: DeckItemContent): string {
  if (content instanceof DeckItemContentString) return content.str;
  return `[${content.type}]`;
}
