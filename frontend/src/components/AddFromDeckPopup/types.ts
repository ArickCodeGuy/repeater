import type { DeckFullDto, DeckItem } from '@repeater/shared';

export type AddFromDeckPopupProps = {
  isShown: boolean;
  close: () => void;
  /** Cards to pick from. `undefined` if the deck is not downloaded */
  deck: DeckFullDto | undefined;
  /** Already added, marked "Added" */
  items: DeckItem['id'][];
  /** Deleted, marked "Deleted" */
  deletedItems: DeckItem['id'][];
  /** Picked ids. The popup closes right after */
  onAdd: (ids: DeckItem['id'][]) => void;
};
