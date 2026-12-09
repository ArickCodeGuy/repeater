import type { DeckFullDto } from '@repeater/shared';
import {
  errorToMessage,
  showErrorAlert,
  showSuccessAlert,
} from '../../components/Alert/showAlert';
import { addLocalDeck, saveLocalDeck } from '../../storage/localDecksStorage';
import { readPlaylists, writePlaylists } from '../../storage/playlistsStorage';
import { dropMissingPlaylistItems } from '../../utils/dropMissingPlaylistItems';

/**
 * Stores `deck` in this browser: as a new deck when `isCreate`, otherwise over the stored one.
 * Shows the result in an alert. Returns the stored deck, or `null` if it could not be stored
 */
export function storeLocalDeck(
  deck: DeckFullDto,
  isCreate: boolean,
): DeckFullDto | null {
  try {
    if (isCreate) {
      const created = addLocalDeck(
        deck.name.trim(),
        deck.description,
        deck.items,
      );
      showSuccessAlert({ title: 'Deck created' });
      return created;
    }
    saveLocalDeck(deck);
    // Playlists of this deck forget the deleted cards
    writePlaylists(dropMissingPlaylistItems(readPlaylists(), deck));
    showSuccessAlert({ title: 'Deck saved' });
    return deck;
  } catch (err) {
    showErrorAlert({
      title: isCreate ? 'Could not create the deck' : 'Could not save the deck',
      content: errorToMessage(err),
    });
    return null;
  }
}
