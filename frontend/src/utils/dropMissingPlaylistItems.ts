import type { DeckFullDto, PlaylistFullDto } from '@repeater/shared';

/**
 * Playlists of `deck` without the cards that are no longer in it
 * (from `items`, `deleted_items` and stats). Other playlists are returned unchanged.
 */
export function dropMissingPlaylistItems(
  playlists: PlaylistFullDto[],
  deck: DeckFullDto,
): PlaylistFullDto[] {
  const ids = new Set(deck.items.map((item) => item.id));
  const keep = (id: number) => ids.has(id);

  return playlists.map((playlist) =>
    playlist.deck_id !== deck.id
      ? playlist
      : {
          ...playlist,
          items: playlist.items.filter(keep),
          deleted_items: playlist.deleted_items.filter(keep),
          stats: {
            ...playlist.stats,
            item_stats: playlist.stats.item_stats.filter((stat) =>
              keep(stat.id),
            ),
          },
        },
  );
}
