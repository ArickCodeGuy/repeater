import type { DeckFullDto } from '@repeater/shared';
import { KTitle } from 'figmaclone-uikit';
import { useLocation, useParams } from 'react-router-dom';
import { useServerDeck } from '../../hooks/useServerDeck';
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

/** Online deck: fetched from the server, readable if it is public or the user's own */
function ServerDeck({ id }: { id: number }) {
  const location = useLocation();
  const state = useServerDeck(id);

  switch (state.status) {
    case 'loading':
      return <p>Loading…</p>;
    case 'notFound':
      return <KTitle>Deck not found</KTitle>;
    case 'error':
      return (
        <>
          <KTitle>Could not load the deck</KTitle>
          <p>{state.message}</p>
        </>
      );
    case 'loaded':
      return (
        <DeckForm
          key={`${id}:${location.key}`}
          deck={state.deck}
          isCreate={false}
        />
      );
  }
}

/**
 * `/deck/:id`: deck fields and its items. Negative ids are local decks of this browser,
 * positive ids online decks. `/deck/-1` creates a deck, filled from the route state's
 * `draft` if there is one ("Create from file"), on the server if `online`
 */
export function DeckView() {
  const { id } = useParams<'id'>();
  const location = useLocation();
  const deckId = Number(id);
  const isCreate = isNewId(id);
  const state = location.state as DeckCreateRouteState;

  const content = () => {
    if (!Number.isInteger(deckId) || deckId === 0) {
      return <KTitle>Deck not found</KTitle>;
    }
    if (deckId > 0) return <ServerDeck id={deckId} />;
    const deck = isCreate
      ? { ...NEW_DECK, ...state?.draft }
      : findLocalDeck(deckId);
    return deck ? (
      // `key`: opening another deck, or another file, resets the form
      <DeckForm
        key={`${deck.id}:${location.key}`}
        deck={deck}
        isCreate={isCreate}
        isOnline={isCreate && state?.online === true}
      />
    ) : (
      <KTitle>Deck not found</KTitle>
    );
  };

  return (
    <DefaultLayout>
      <section className="section">
        <div className="DeckView container">{content()}</div>
      </section>
    </DefaultLayout>
  );
}
