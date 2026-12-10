import { KTitle } from 'figmaclone-uikit';
import { useParams, useSearchParams } from 'react-router-dom';
import { DefaultLayout } from '../../layouts/DefaultLayout/DefaultLayout';
import { findLocalDeck } from '../../storage/localDecksStorage';
import { findPlaylist } from '../../storage/playlistsStorage';
import { isNewId } from '../../utils/newId';
import {
  NewOnlinePlaylist,
  NewPlaylistForm,
  OnlinePlaylist,
} from './OnlinePlaylistPages';
import { PlaylistForm } from './PlaylistForm';
import './styles.scss';

/**
 * `/playlist/:id`: playlist fields, link to its deck, added and deleted cards.
 * `/playlist/-1?deck_id=…` creates a playlist of that local deck;
 * with `&online=1` an online playlist of an online deck. `/playlist/:id?online=1` edits an online playlist.
 */
export function PlaylistView() {
  const { id } = useParams<'id'>();
  const [searchParams] = useSearchParams();
  const isCreate = isNewId(id);
  const deckId = searchParams.get('deck_id') ?? undefined;
  const isOnline = searchParams.get('online') === '1';

  const content = () => {
    if (isOnline && !isCreate) return <OnlinePlaylist key={id} id={id} />;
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
      <section className="section">
        <div className="PlaylistView container">{content()}</div>
      </section>
    </DefaultLayout>
  );
}
