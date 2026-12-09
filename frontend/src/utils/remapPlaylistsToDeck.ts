import type { DeckFullDto, PlaylistFullDto } from '@repeater/shared';
import { matchPublishedItemIds } from './matchPublishedItemIds';

/**
 * Playlists of `oldDeck` moved to `newDeck`: the same deck after publishing,
 * possibly under a new id and with new item ids (see `matchPublishedItemIds`).
 * Other playlists are returned unchanged.
 */
export function remapPlaylistsToDeck(
  playlists: PlaylistFullDto[],
  oldDeck: DeckFullDto,
  newDeck: DeckFullDto,
): PlaylistFullDto[] {
  const itemIds = matchPublishedItemIds(oldDeck, newDeck);
  const mapIds = (ids: number[]) => ids.flatMap((id) => itemIds.get(id) ?? []);

  return playlists.map((playlist) =>
    playlist.deck_id !== oldDeck.id
      ? playlist
      : {
          ...playlist,
          deck_id: newDeck.id,
          items: mapIds(playlist.items),
          deleted_items: mapIds(playlist.deleted_items),
          stats: {
            ...playlist.stats,
            item_stats: playlist.stats.item_stats.flatMap((stat) => {
              const id = itemIds.get(stat.id);
              return id === undefined ? [] : [{ ...stat, id }];
            }),
          },
        },
  );
}
