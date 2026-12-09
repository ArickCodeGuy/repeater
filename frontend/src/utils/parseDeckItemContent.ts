import { DeckItemContentString, type DeckItemContent } from '@repeater/shared';

/** Known content classes. Add new `DeckItemContent` implementations here */
export const CONTENT_CLASSES = [DeckItemContentString];

/**
 * Parses `DeckItem['question' | 'answer']`.
 * Unknown or broken content is returned as a plain object, shown as "Unsupported content".
 */
export function parseDeckItemContent(json: string): DeckItemContent {
  try {
    const { type } = JSON.parse(json) as { type?: unknown };
    const ContentClass = CONTENT_CLASSES.find((c) => c.type === type);
    if (ContentClass) return ContentClass.fromString(json);
    return { type: String(type), toString: () => json };
  } catch {
    return { type: 'Invalid', toString: () => json };
  }
}
