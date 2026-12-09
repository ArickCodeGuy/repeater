import type { DeckFullDto, PlaylistFullDto } from '@repeater/shared';
import { createEmptyStats } from './createEmptyStats';
import { NEW_ID } from './newId';

/** New, unsaved playlist of `deck`: deck's name and description, no cards, no stats */
export function createPlaylistDraft(deck: DeckFullDto): PlaylistFullDto {
  return {
    id: NEW_ID,
    name: deck.name,
    description: deck.description,
    deck_id: deck.id,
    items: [],
    deleted_items: [],
    stats: createEmptyStats(),
  };
}
