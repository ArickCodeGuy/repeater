import type { Playlist } from '@repeater/shared';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  showSuccessAlert,
  showWarningAlert,
} from '../../components/Alert/showAlert';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { findLocalDeck } from '../../storage/localDecksStorage';
import {
  addPlaylist,
  findPlaylist,
  savePlaylist,
} from '../../storage/playlistsStorage';
import { getAddableItemIds } from '../../utils/getAddableItemIds';

/** State and actions of `PlaylistForm`. Changes are stored only on `save` */
export function usePlaylistForm(playlist: Playlist, isCreate: boolean) {
  const navigate = useNavigate();
  const [name, setName] = useState(playlist.name);
  const [description, setDescription] = useState(playlist.description);
  /** Added cards. Saved together with name and description */
  const [items, setItems] = useState(playlist.items);
  const deck = findLocalDeck(playlist.deck_id);

  /** Adds every deck card that isn't added or deleted yet */
  const addAll = () => {
    const toAdd = getAddableItemIds(deck, items, playlist.deleted_items);
    if (!toAdd.length) {
      showWarningAlert({ title: 'All cards of the deck are already added' });
      return;
    }
    setItems([...items, ...toAdd]);
  };

  const save = () => {
    if (isCreate) {
      const created = addPlaylist({
        ...playlist,
        name: name.trim(),
        description,
        items,
      });
      navigate(replaceRouteParams('PLAYLIST', { id: created.id }));
    } else {
      // Read again: stats may have changed since the page opened
      savePlaylist({
        ...(findPlaylist(playlist.id) ?? playlist),
        name,
        description,
        items,
      });
    }
    showSuccessAlert({ title: 'Playlist saved' });
  };

  return {
    deck,
    name,
    setName,
    description,
    setDescription,
    items,
    addAll,
    save,
  };
}
