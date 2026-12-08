import type { Playlist } from '@repeater/shared';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { showSuccessAlert } from '../../components/Alert/showAlert';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { findLocalDeck } from '../../storage/localDecksStorage';
import {
  addPlaylist,
  findPlaylist,
  savePlaylist,
} from '../../storage/playlistsStorage';
import { usePlaylistItems } from './usePlaylistItems';

/** State and actions of `PlaylistForm`. Changes are stored only on `save` */
export function usePlaylistForm(playlist: Playlist, isCreate: boolean) {
  const navigate = useNavigate();
  const [name, setName] = useState(playlist.name);
  const [description, setDescription] = useState(playlist.description);
  const deck = findLocalDeck(playlist.deck_id);
  /** Added and deleted cards. Saved together with name and description */
  const cards = usePlaylistItems(playlist, deck);

  const save = () => {
    const changes = {
      name: isCreate ? name.trim() : name,
      description,
      items: cards.items,
      deleted_items: cards.deletedItems,
    };
    if (isCreate) {
      const created = addPlaylist({ ...playlist, ...changes });
      navigate(replaceRouteParams('PLAYLIST', { id: created.id }));
    } else {
      // Read again: stats may have changed since the page opened
      savePlaylist({ ...(findPlaylist(playlist.id) ?? playlist), ...changes });
    }
    showSuccessAlert({
      title: isCreate ? 'Playlist created' : 'Playlist saved',
    });
  };

  return {
    deck,
    name,
    setName,
    description,
    setDescription,
    ...cards,
    save,
  };
}
