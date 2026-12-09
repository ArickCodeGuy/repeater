import type { DeckFullDto } from '@repeater/shared';
import { KTitle } from 'figmaclone-uikit';
import { useLocation, useParams } from 'react-router-dom';
import { DefaultLayout } from '../../layouts/DefaultLayout/DefaultLayout';
import { findLocalDeck } from '../../storage/localDecksStorage';
import { isNewId, NEW_ID } from '../../utils/newId';
import { DeckForm } from './DeckForm';
import type { DeckCreateRouteState } from './types';
import './styles.scss';

/** Unsaved deck shown on `/deck/-1` */
const NEW_DECK: DeckFullDto = {
  id: NEW_ID,
  name: '',
  description: '',
  is_public: false,
  user_id: null,
  items: [],
};

/**
 * `/deck/:id`: deck fields and its items. `/deck/-1` creates a local deck,
 * filled from the route state's `draft` if there is one ("Create from file")
 */
export function DeckView() {
  const { id } = useParams<'id'>();
  const location = useLocation();
  const isCreate = isNewId(id);
  const state = location.state as DeckCreateRouteState;
  const draft = state?.draft;
  const deck = isCreate ? { ...NEW_DECK, ...draft } : findLocalDeck(id);

  return (
    <DefaultLayout>
      <div className="DeckView container">
        {/* `key`: opening another deck, or another file, resets the form */}
        {deck ? (
          <DeckForm
            key={`${deck.id}:${location.key}`}
            deck={deck}
            isCreate={isCreate}
            isOnline={isCreate && state?.online === true}
          />
        ) : (
          <KTitle>Deck not found</KTitle>
        )}
      </div>
    </DefaultLayout>
  );
}
