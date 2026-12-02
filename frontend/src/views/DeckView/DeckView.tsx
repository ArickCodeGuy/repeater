import type { DeckFullDto } from '@repeater/shared';
import { KInput, KTitle } from 'figmaclone-uikit';
import { useState, type CSSProperties } from 'react';
import { useParams } from 'react-router-dom';
import { DeckItemsTable } from '../../components/DeckItemsTable/DeckItemsTable';
import { DefaultLayout } from '../../layouts/DefaultLayout/DefaultLayout';
import { userLocalDecksMock } from '../../mocks/userLocalDecks';
import './styles.scss';

/** `/deck/:id`: deck fields and its items */
export function DeckView() {
  const { id } = useParams<'id'>();
  // TODO: read `UserLocalDecks` from localStorage instead of the mock
  const deck = userLocalDecksMock.find((d) => String(d.id) === id);

  return (
    <DefaultLayout>
      <div className="DeckView container">
        {/* `key`: opening another deck resets the form */}
        {deck ? <DeckForm key={deck.id} deck={deck} /> : <KTitle>Deck not found</KTitle>}
      </div>
    </DefaultLayout>
  );
}

function DeckForm({ deck }: { deck: DeckFullDto }) {
  const [name, setName] = useState(deck.name);
  const [description, setDescription] = useState(deck.description);

  return (
    <>
      <KTitle>{name || 'Untitled deck'}</KTitle>
      <div className="krow" style={{ '--column-gap': '10px' } as CSSProperties}>
        <div className="kcol-12 kcol-md-2">
          <KInput value={String(deck.id)} label="Id" disabled />
        </div>
        <div className="kcol-12 kcol-md-10">
          <KInput value={name} label="Name" required onChange={setName} />
        </div>
        <div className="kcol-12">
          <KInput value={description} label="Description" onChange={setDescription} />
        </div>
      </div>
      <KTitle>Cards ({deck.items.length})</KTitle>
      <DeckItemsTable items={deck.items} />
    </>
  );
}
