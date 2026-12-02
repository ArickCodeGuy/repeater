import type { DeckItemDto, UserDeck, UserLocalDecks } from '@repeater/shared';

/**
 * Items of `userDeck` in `userDeck.items` order, taken from its deck in `localDecks`.
 * Skips ids that are deleted or missing from the deck.
 */
export function getUserDeckItems(userDeck: UserDeck, localDecks: UserLocalDecks): DeckItemDto[] {
  const deck = localDecks.find((d) => d.id === userDeck.deck_id);
  if (!deck) return [];

  const byId = new Map(deck.items.map((item) => [item.id, item]));
  const deleted = new Set(userDeck.deleted_items);

  return userDeck.items.flatMap((id) => {
    const item = byId.get(id);
    return item && !deleted.has(id) ? [item] : [];
  });
}
