import type { DeckFullDto, PlaylistFullDto } from '@repeater/shared';
import { createEmptyStats } from './createEmptyStats';
import { NEW_ID } from './newId';

/**
 * New, unsaved playlist of `deck`: deck's name and description, all its cards, no stats.
 * The create page has no card sections: cards are picked on the edit page afterwards.
 * `from` (a playlist file, or the form before the deck was changed) fills it instead: its
 * fields, stats, and its cards that are in the deck — all of them with `keepCards`
 */
export function createPlaylistDraft(
  deck: DeckFullDto,
  from?: PlaylistFullDto,
  { keepCards = false } = {},
): PlaylistFullDto {
  const deckIds = new Set(deck.items.map((item) => item.id));
  const inDeck = (ids: number[]) => ids.filter((id) => deckIds.has(id));
  if (from && from.deck_id === deck.id) {
    if (keepCards) return { ...from, id: NEW_ID };
    return {
      ...from,
      id: NEW_ID,
      items: inDeck(from.items),
      deleted_items: inDeck(from.deleted_items),
    };
  }
  return {
    id: NEW_ID,
    name: deck.name,
    description: deck.description,
    deck_id: deck.id,
    items: [...deckIds],
    deleted_items: [],
    stats: createEmptyStats(),
  };
}
