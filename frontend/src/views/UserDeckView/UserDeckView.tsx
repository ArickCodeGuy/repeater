import type { UserDeck } from '@repeater/shared';
import { KInput, KTitle } from 'figmaclone-uikit';
import { useState, type CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { DeckItemsTable } from '../../components/DeckItemsTable/DeckItemsTable';
import { DefaultLayout } from '../../layouts/DefaultLayout/DefaultLayout';
import { userDecksMock } from '../../mocks/userDeck';
import { userLocalDecksMock } from '../../mocks/userLocalDecks';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { getDeckItemsByIds } from '../../utils/getDeckItemsByIds';
import './styles.scss';

/** `/user-deck/:id`: user deck fields, link to its deck, added and deleted cards */
export function UserDeckView() {
  const { id } = useParams<'id'>();
  // TODO: read `UserDeck`s from localStorage instead of the mock
  const userDeck = userDecksMock.find((d) => String(d.id) === id);

  return (
    <DefaultLayout>
      <div className="UserDeckView container">
        {/* `key`: opening another user deck resets the form */}
        {userDeck ? (
          <UserDeckForm key={userDeck.id} userDeck={userDeck} />
        ) : (
          <KTitle>User deck not found</KTitle>
        )}
      </div>
    </DefaultLayout>
  );
}

function UserDeckForm({ userDeck }: { userDeck: UserDeck }) {
  const [name, setName] = useState(userDeck.name);
  const [description, setDescription] = useState(userDeck.description);

  // TODO: read `UserLocalDecks` from localStorage instead of the mock
  const deck = userLocalDecksMock.find((d) => d.id === userDeck.deck_id);
  const addedItems = getDeckItemsByIds(deck, userDeck.items);
  const deletedItems = getDeckItemsByIds(deck, userDeck.deleted_items);

  return (
    <>
      <KTitle>{name || 'Untitled deck'}</KTitle>
      <div className="krow" style={{ '--column-gap': '10px' } as CSSProperties}>
        <div className="kcol-12 kcol-md-2">
          <KInput value={String(userDeck.id)} label="Id" disabled />
        </div>
        <div className="kcol-12 kcol-md-10">
          <KInput value={name} label="Name" required onChange={setName} />
        </div>
        <div className="kcol-12">
          <KInput value={description} label="Description" onChange={setDescription} />
        </div>
      </div>
      <div className="deck-link">
        Deck:{' '}
        <Link to={replaceRouteParams('DECK', { id: userDeck.deck_id })}>
          {deck ? deck.name : 'Not downloaded'} (#{userDeck.deck_id})
        </Link>
      </div>
      <KTitle>Added cards ({addedItems.length})</KTitle>
      <DeckItemsTable items={addedItems} />
      <KTitle>Deleted cards ({deletedItems.length})</KTitle>
      <DeckItemsTable items={deletedItems} />
    </>
  );
}
