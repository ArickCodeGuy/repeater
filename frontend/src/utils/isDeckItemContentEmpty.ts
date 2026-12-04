import { DeckItemContentString, type DeckItemContent } from '@repeater/shared';

/** Content that has nothing to show, e.g. a string of spaces. Unknown types count as filled */
export function isDeckItemContentEmpty(content: DeckItemContent): boolean {
  if (content instanceof DeckItemContentString) return !content.str.trim();
  return false;
}
