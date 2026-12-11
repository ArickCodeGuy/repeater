import type { DeckFullDto, PlaylistFullDto } from '@repeater/shared';
import { createEmptyStats } from './createEmptyStats';
import { NEW_ID } from './newId';

/**
 * New, unsaved playlist of `deck`: deck's name and description, all its cards, no stats.
 * The create page has no card sections: cards are picked on the edit page afterwards
 */
export function createPlaylistDraft(deck: DeckFullDto): PlaylistFullDto {
  return {
    id: NEW_ID,
    name: deck.name,
    description: deck.description,
    deck_id: deck.id,
    items: deck.items.map((item) => item.id),
    deleted_items: [],
    stats: createEmptyStats(),
  };
}
