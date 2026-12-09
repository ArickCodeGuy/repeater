import type { DeckFullDto } from '@repeater/shared';
import { KTitle } from 'figmaclone-uikit';
import { useParams, useSearchParams } from 'react-router-dom';
import { useServerDeck } from '../../hooks/useServerDeck';
import { DefaultLayout } from '../../layouts/DefaultLayout/DefaultLayout';
import { findLocalDeck } from '../../storage/localDecksStorage';
import { findPlaylist } from '../../storage/playlistsStorage';
import { createPlaylistDraft } from '../../utils/createPlaylistDraft';
import { isNewId } from '../../utils/newId';
import { PlaylistForm } from './PlaylistForm';
import './styles.scss';

/** New playlist of `deck`. `online`: created on the server, with the deck fetched from it */
function NewPlaylistForm({
  deck,
  online = false,
}: {
  deck: DeckFullDto;
  online?: boolean;
}) {
  return (
    <PlaylistForm
      playlist={createPlaylistDraft(deck)}
      isCreate
      onlineDeck={online ? deck : undefined}
    />
  );
}

/** Create page of an online playlist: the deck comes from the server, nothing from this browser */
function NewOnlinePlaylist({ deckId }: { deckId: number }) {
  const state = useServerDeck(deckId);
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
      return <NewPlaylistForm deck={state.deck} online />;
  }
}

/**
 * `/playlist/:id`: playlist fields, link to its deck, added and deleted cards.
 * `/playlist/-1?deck_id=…` creates a playlist of that local deck;
 * with `&online=1` an online playlist of an online deck.
 */
export function PlaylistView() {
  const { id } = useParams<'id'>();
  const [searchParams] = useSearchParams();
  const isCreate = isNewId(id);
  const deckId = searchParams.get('deck_id') ?? undefined;
  const isOnline = isCreate && searchParams.get('online') === '1';

  const content = () => {
    if (isOnline) {
      const onlineId = Number(deckId);
      return Number.isInteger(onlineId) && onlineId > 0 ? (
        <NewOnlinePlaylist key={onlineId} deckId={onlineId} />
      ) : (
        <KTitle>Deck not found</KTitle>
      );
    }
    if (isCreate) {
      const deck = findLocalDeck(deckId);
      return deck ? (
        <NewPlaylistForm key={deck.id} deck={deck} />
      ) : (
        <KTitle>Deck not found</KTitle>
      );
    }
    const playlist = findPlaylist(id);
    return playlist ? (
      // `key`: opening another playlist resets the form
      <PlaylistForm key={playlist.id} playlist={playlist} isCreate={false} />
    ) : (
      <KTitle>Playlist not found</KTitle>
    );
  };

  return (
    <DefaultLayout>
      <div className="PlaylistView container">{content()}</div>
    </DefaultLayout>
  );
}
