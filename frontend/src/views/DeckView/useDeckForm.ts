import type { DeckFullDto } from '@repeater/shared';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePublishDeck } from '../../hooks/usePublishDeck';
import { useUploadDeck } from '../../hooks/useUploadDeck';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { findLocalDeck } from '../../storage/localDecksStorage';
import { isLocalDeck } from '../../utils/isLocalDeck';
import { storeLocalDeck } from './storeLocalDeck';
import { useDeckCards } from './useDeckCards';

/**
 * State and actions of `DeckForm`. Changes are stored only on `save`:
 * in this browser for local decks, on the server for online ones.
 * `saveLabel`: text of the button that stores them, for hints
 */
export function useDeckForm(
  deck: DeckFullDto,
  isCreate: boolean,
  saveLabel: string,
) {
  const navigate = useNavigate();
  const { setPublic, publishing } = usePublishDeck();
  const { upload, saveOnline, sending } = useUploadDeck();
  const [name, setName] = useState(deck.name);
  const [description, setDescription] = useState(deck.description);
  const [isPublic, setIsPublic] = useState(deck.is_public);
  /** Cards. Saved together with name and description */
  const { items, setItems, addCard, updateItem, deleteItems } = useDeckCards(
    deck,
    saveLabel,
  );
  const isLocal = isCreate || isLocalDeck(deck);

  /** The deck with the form's values. A local deck is read again: it may have changed since the page opened */
  const edited = (): DeckFullDto => ({
    ...((isLocal && findLocalDeck(deck.id)) || deck),
    name,
    description,
    items,
  });

  /** Online deck: new cards get server ids, or saving again would create them twice */
  const save = async () => {
    if (isLocal) {
      const stored = storeLocalDeck(edited(), isCreate);
      if (stored && isCreate) {
        navigate(replaceRouteParams('DECK', { id: stored.id }));
      }
      return;
    }
    const saved = await saveOnline(edited());
    if (saved) setItems(saved.items);
  };

  /** "Publish" / "Unpublish" of the user's own online deck */
  const togglePublic = async () => {
    const changed = await setPublic(deck, !isPublic);
    if (changed) setIsPublic(changed.is_public);
  };

  return {
    name,
    setName,
    description,
    setDescription,
    items,
    addCard,
    updateItem,
    deleteItems,
    isPublic,
    save: () => void save(),
    sending,
    upload: () => void upload(edited()),
    togglePublic: () => void togglePublic(),
    publishing,
  };
}
