import type { DeckItemDto } from '@repeater/shared';
import { useState } from 'react';

/** State of the "Edit card" popup in `DeckCardsSection` */
export function useEditCard(items: DeckItemDto[]) {
  /** Card in the popup. Kept after closing, so it doesn't empty while fading out */
  const [card, setCard] = useState<DeckItemDto>();
  const [isShown, setShown] = useState(false);
  /** New key on every opening: the popup starts from the card's current values */
  const [key, setKey] = useState(0);

  const open = (id: DeckItemDto['id']) => {
    setCard(items.find((item) => item.id === id));
    setKey((k) => k + 1);
    setShown(true);
  };

  return { card, isShown, key, open, close: () => setShown(false) };
}
