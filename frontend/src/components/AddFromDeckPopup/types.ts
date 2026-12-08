import type { DeckItem, DeckItemDto } from '@repeater/shared';

export type AddFromDeckPopupProps = {
  isShown: boolean;
  close: () => void;
  /** Shown in the title. `undefined` if the deck is not downloaded */
  deckName: string | undefined;
  /** Cards to pick from */
  items: DeckItemDto[];
  /** Picked ids. The popup closes right after */
  onAdd: (ids: DeckItem['id'][]) => void;
};
