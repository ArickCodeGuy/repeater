import type { DeckItemContent } from '@repeater/shared';

export type DeckItemContentEditProps = {
  value: DeckItemContent;
  /** Called with a new content object on every change */
  onUpdate: (item: DeckItemContent) => void;
  /** Text above the editor, e.g. "Question" */
  label?: string;
};
