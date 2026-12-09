import type { DeckFullDto, PlaylistFullDto } from '@repeater/shared';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  errorToMessage,
  showErrorAlert,
  showSuccessAlert,
} from '../../components/Alert/showAlert';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { findLocalDeck } from '../../storage/localDecksStorage';
import {
  addPlaylist,
  findPlaylist,
  savePlaylist,
} from '../../storage/playlistsStorage';
import { createEmptyStats } from '../../utils/createEmptyStats';
import { usePlaylistItems } from './usePlaylistItems';

/**
 * State and actions of `PlaylistForm`. Changes are stored only on `save`.
 * `onlineDeck`: deck of a new online playlist, fetched from the server
 */
export function usePlaylistForm(
  playlist: PlaylistFullDto,
  isCreate: boolean,
  onlineDeck?: DeckFullDto,
) {
  const navigate = useNavigate();
  const [name, setName] = useState(playlist.name);
  const [description, setDescription] = useState(playlist.description);
  const deck = onlineDeck ?? findLocalDeck(playlist.deck_id);
  /** Added and deleted cards. Saved together with name and description */
  const cards = usePlaylistItems(playlist, deck);
  /** Practice stats. Not part of the form: changed in storage right away */
  const [stats, setStats] = useState(playlist.stats);

  /** Deletes the practice stats of the stored playlist, play count and time included */
  const resetProgress = () => {
    const empty = createEmptyStats();
    const stored = findPlaylist(playlist.id);
    if (stored) savePlaylist({ ...stored, stats: empty });
    setStats(empty);
    showSuccessAlert({ title: 'Progress reset' });
  };

  /** Stores the form. `quiet`: no success alert. Returns whether it was stored */
  const save = ({ quiet = false } = {}): boolean => {
    const changes = {
      name: isCreate ? name.trim() : name,
      description,
      items: cards.items,
      deleted_items: cards.deletedItems,
    };
    try {
      if (isCreate) {
        const created = addPlaylist({ ...playlist, ...changes });
        navigate(replaceRouteParams('PLAYLIST', { id: created.id }));
      } else {
        // Read again: stats may have changed since the page opened
        savePlaylist({
          ...(findPlaylist(playlist.id) ?? playlist),
          ...changes,
        });
      }
    } catch (err) {
      showErrorAlert({
        title: isCreate
          ? 'Could not create the playlist'
          : 'Could not save the playlist',
        content: errorToMessage(err),
      });
      return false;
    }
    if (!quiet) {
      showSuccessAlert({
        title: isCreate ? 'Playlist created' : 'Playlist saved',
      });
    }
    return true;
  };

  return {
    deck,
    name,
    setName,
    description,
    setDescription,
    ...cards,
    stats,
    resetProgress,
    save,
  };
}
