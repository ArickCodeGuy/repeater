import type { KSelectOption } from 'figmaclone-uikit';
import { DeckItemContentString, type DeckItemContent } from '@repeater/shared';

type ContentTypeEntry = {
  label: string;
  /** New content of this type when the user switches to it */
  create: () => DeckItemContent;
};

/** Content types the user can pick. Add an entry for each new type. */
export const CONTENT_TYPES: Record<string, ContentTypeEntry> = {
  [DeckItemContentString.type]: {
    label: 'Text',
    create: () => new DeckItemContentString(''),
  },
};

/** Select options; an unknown current type is shown as a disabled option */
export const getContentTypeOptions = (
  currentType: string,
): KSelectOption<string>[] => {
  const options = Object.entries(CONTENT_TYPES).map(([value, { label }]) => ({
    value,
    label,
  }));
  return currentType in CONTENT_TYPES
    ? options
    : [...options, { value: currentType, label: currentType, disabled: true }];
};
