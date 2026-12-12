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
  resetPlaylistStats,
  storePlaylist,
  type PlaylistChanges,
} from '../../utils/playlistStore';
import { usePlaylistItems } from './usePlaylistItems';

/** `PlaylistForm` state. Stored on `save`: on the server when `onlineDeck` is given, else locally */
export function usePlaylistForm(
  playlist: PlaylistFullDto,
  isCreate: boolean,
  onlineDeck?: DeckFullDto,
) {
  const navigate = useNavigate();
  const isOnline = onlineDeck !== undefined;
  const [name, setName] = useState(playlist.name);
  const [description, setDescription] = useState(playlist.description);
  /** Changed when a card is updated or deleted in the deck from this page */
  const [deck, setDeck] = useState(
    () => onlineDeck ?? findLocalDeck(playlist.deck_id),
  );
  /** Added and deleted cards. Saved together with name and description */
  const cards = usePlaylistItems(playlist, deck);
  /** Practice stats: changed in storage right away, not on `save` */
  const [stats, setStats] = useState(playlist.stats);
  const [saving, setSaving] = useState(false);

  /** Deletes the practice stats of the stored playlist, play count and time included */
  const resetProgress = async () => {
    setSaving(true);
    try {
      setStats(await resetPlaylistStats(playlist.id, isOnline));
      showSuccessAlert({ title: 'Progress reset' });
    } catch (err) {
      showErrorAlert({
        title: 'Could not reset progress',
        content: errorToMessage(err),
      });
    } finally {
      setSaving(false);
    }
  };

  /** Stores the form. `quiet`: no success alert. Resolves with whether it was stored */
  const save = async ({ quiet = false } = {}): Promise<boolean> => {
    const changes: PlaylistChanges = {
      name: isCreate ? name.trim() : name,
      description,
      items: cards.items,
      deleted_items: cards.deletedItems,
    };
    setSaving(true);
    try {
      const stored = await storePlaylist(playlist, changes, {
        isCreate,
        online: isOnline,
      });
      setStats(stored.stats);
      if (isCreate) navigate(replaceRouteParams('PLAYLIST', { id: stored.id }));
    } catch (err) {
      showErrorAlert({
        title: isCreate
          ? 'Could not create the playlist'
          : 'Could not save the playlist',
        content: errorToMessage(err),
      });
      return false;
    } finally {
      setSaving(false);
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
    setDeck,
    name,
    setName,
    description,
    setDescription,
    ...cards,
    stats,
    saving,
    resetProgress,
    save,
  };
}
