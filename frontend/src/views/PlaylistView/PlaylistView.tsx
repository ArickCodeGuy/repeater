import type { Playlist } from '@repeater/shared';
import { KInput, KTitle } from 'figmaclone-uikit';
import { useState, type CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { DeckItemsTable } from '../../components/DeckItemsTable/DeckItemsTable';
import { DefaultLayout } from '../../layouts/DefaultLayout/DefaultLayout';
import { playlistsMock } from '../../mocks/playlists';
import { localDecksMock } from '../../mocks/localDecks';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { getDeckItemsByIds } from '../../utils/getDeckItemsByIds';
import './styles.scss';

/** `/playlist/:id`: playlist fields, link to its deck, added and deleted cards */
export function PlaylistView() {
  const { id } = useParams<'id'>();
  // TODO: read `Playlist`s from localStorage instead of the mock
  const playlist = playlistsMock.find((d) => String(d.id) === id);

  return (
    <DefaultLayout>
      <div className="PlaylistView container">
        {/* `key`: opening another playlist resets the form */}
        {playlist ? (
          <PlaylistForm key={playlist.id} playlist={playlist} />
        ) : (
          <KTitle>Playlist not found</KTitle>
        )}
      </div>
    </DefaultLayout>
  );
}

function PlaylistForm({ playlist }: { playlist: Playlist }) {
  const [name, setName] = useState(playlist.name);
  const [description, setDescription] = useState(playlist.description);

  // TODO: read `LocalDecks` from localStorage instead of the mock
  const deck = localDecksMock.find((d) => d.id === playlist.deck_id);
  const addedItems = getDeckItemsByIds(deck, playlist.items);
  const deletedItems = getDeckItemsByIds(deck, playlist.deleted_items);

  return (
    <>
      <KTitle>{name || 'Untitled deck'}</KTitle>
      <div className="krow" style={{ '--column-gap': '10px' } as CSSProperties}>
        <div className="kcol-12 kcol-md-2">
          <KInput value={String(playlist.id)} label="Id" disabled />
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
        <Link to={replaceRouteParams('DECK', { id: playlist.deck_id })}>
          {deck ? deck.name : 'Not downloaded'} (#{playlist.deck_id})
        </Link>
      </div>
      <KTitle>Added cards ({addedItems.length})</KTitle>
      <DeckItemsTable items={addedItems} />
      <KTitle>Deleted cards ({deletedItems.length})</KTitle>
      <DeckItemsTable items={deletedItems} />
    </>
  );
}
