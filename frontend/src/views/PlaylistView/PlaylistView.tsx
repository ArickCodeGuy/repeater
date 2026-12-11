import { KTitle } from 'react-uikit';
import { useLocation, useParams, useSearchParams } from 'react-router-dom';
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
import { PlaylistHeading } from './PlaylistHeading';
import { LocalDeckSelect, OnlineDeckSelect } from './PlaylistDeckSelect';
import './styles.scss';

/**
 * `/playlist/:id`: playlist fields, link to its deck, added and deleted cards.
 * `/playlist/-1` (`&online=1`) asks for a deck first.
 * `/playlist/-1?deck_id=…` creates a playlist of that local deck;
 * with `&online=1` an online playlist of an online deck. `/playlist/:id?online=1` edits an online playlist.
 */
export function PlaylistView() {
  const { id } = useParams<'id'>();
  const [searchParams] = useSearchParams();
  const isCreate = isNewId(id);
  const deckId = searchParams.get('deck_id') ?? undefined;
  const isOnline = searchParams.get('online') === '1';
  /** New for every navigation: a new file fills the form again */
  const navKey = useLocation().key;

  const content = () => {
    if (isCreate && deckId === undefined) {
      const DeckSelect = isOnline ? OnlineDeckSelect : LocalDeckSelect;
      return (
        <>
          <PlaylistHeading isCreate isOnline={isOnline} name="" />
          <p>A playlist practices the cards of one deck. Choose it:</p>
          <div className="deck-select">
            <DeckSelect />
          </div>
        </>
      );
    }
    if (isOnline && !isCreate) return <OnlinePlaylist key={id} id={id} />;
    if (isOnline) {
      const onlineId = Number(deckId);
      return Number.isInteger(onlineId) && onlineId > 0 ? (
        <NewOnlinePlaylist key={`${onlineId}:${navKey}`} deckId={onlineId} />
      ) : (
        <KTitle>Deck not found</KTitle>
      );
    }
    if (isCreate) {
      const deck = findLocalDeck(deckId);
      return deck ? (
        <NewPlaylistForm key={`${deck.id}:${navKey}`} deck={deck} />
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
