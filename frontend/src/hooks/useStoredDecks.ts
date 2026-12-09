import type { LocalDecks } from '@repeater/shared';
import { useEffect, useState } from 'react';
import {
  LOCAL_DECKS_CHANGED_EVENT,
  readLocalDecks,
} from '../storage/localDecksStorage';

/** Saved local decks, re-read whenever they change in this tab or another one */
export function useStoredDecks(): LocalDecks {
  const [decks, setDecks] = useState(readLocalDecks);

  useEffect(() => {
    const reread = () => setDecks(readLocalDecks());
    window.addEventListener(LOCAL_DECKS_CHANGED_EVENT, reread);
    window.addEventListener('storage', reread); // Other tabs
    return () => {
      window.removeEventListener(LOCAL_DECKS_CHANGED_EVENT, reread);
      window.removeEventListener('storage', reread);
    };
  }, []);

  return decks;
}
