import type {
  DeckItemDto,
  LocalDecks,
  PlaylistFullDto,
} from '@repeater/shared';

/**
 * Items of `playlist` in `playlist.items` order, taken from its deck in `localDecks`.
 * Skips ids that are deleted or missing from the deck.
 */
export function getPlaylistItems(
  playlist: PlaylistFullDto,
  localDecks: LocalDecks,
): DeckItemDto[] {
  const deck = localDecks.find((d) => d.id === playlist.deck_id);
  if (!deck) return [];

  const byId = new Map(deck.items.map((item) => [item.id, item]));
  const deleted = new Set(playlist.deleted_items);

  return playlist.items.flatMap((id) => {
    const item = byId.get(id);
    return item && !deleted.has(id) ? [item] : [];
  });
}
