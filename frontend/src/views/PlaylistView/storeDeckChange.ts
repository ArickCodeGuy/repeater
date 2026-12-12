import type { DeckFullDto, DeckItemDto } from '@repeater/shared';
import { deckController } from '../../api/deckController';
import { findLocalDeck, saveLocalDeck } from '../../storage/localDecksStorage';
import { readPlaylists, writePlaylists } from '../../storage/playlistsStorage';
import { dropMissingPlaylistItems } from '../../utils/dropMissingPlaylistItems';

/** What changed, in the shape of `DeckUpdateDto`: the server keeps cards missing from `items` */
export type DeckChange = {
  items?: DeckItemDto[];
  delete_items?: DeckItemDto['id'][];
};

/** Stores a local deck; local playlists of it forget the deleted cards */
function storeLocal(deck: DeckFullDto) {
  saveLocalDeck(deck);
  writePlaylists(dropMissingPlaylistItems(readPlaylists(), deck));
}

/**
 * Stores a change of `deck`'s cards and resolves with the stored deck.
 * Online: sends `change` to the server (a copy in this browser is updated too).
 * Offline: applies `edit` to the deck's cards in this browser. Throws if it fails
 */
export async function storeDeckChange(
  deck: DeckFullDto,
  isOnline: boolean,
  edit: (items: DeckItemDto[]) => DeckItemDto[],
  change: DeckChange,
): Promise<DeckFullDto> {
  if (isOnline) {
    const { id, name, description } = deck;
    const stored = await deckController.update({
      id,
      name,
      description,
      ...change,
    });
    if (findLocalDeck(id)) storeLocal(stored);
    return stored;
  }
  // Read again: the deck may have changed since the page opened
  const base = findLocalDeck(deck.id) ?? deck;
  const stored = { ...base, items: edit(base.items) };
  storeLocal(stored);
  return stored;
}
