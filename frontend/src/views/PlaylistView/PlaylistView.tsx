import { KTitle } from 'figmaclone-uikit';
import { useParams, useSearchParams } from 'react-router-dom';
import { DefaultLayout } from '../../layouts/DefaultLayout/DefaultLayout';
import { findLocalDeck } from '../../storage/localDecksStorage';
import { findPlaylist } from '../../storage/playlistsStorage';
import { createPlaylistDraft } from '../../utils/createPlaylistDraft';
import { isNewId } from '../../utils/newId';
import { PlaylistForm } from './PlaylistForm';
import './styles.scss';

/**
 * `/playlist/:id`: playlist fields, link to its deck, added and deleted cards.
 * `/playlist/-1?deck_id=…` creates a playlist with all cards of that deck.
 */
export function PlaylistView() {
  const { id } = useParams<'id'>();
  const [searchParams] = useSearchParams();
  const isCreate = isNewId(id);

  const deckForNew = isCreate ? findLocalDeck(searchParams.get('deck_id') ?? undefined) : undefined;
  const playlist = isCreate
    ? deckForNew && createPlaylistDraft(deckForNew)
    : findPlaylist(id);

  return (
    <DefaultLayout>
      <div className="PlaylistView container">
        {/* `key`: opening another playlist resets the form */}
        {playlist ? (
          <PlaylistForm key={playlist.id} playlist={playlist} isCreate={isCreate} />
        ) : (
          <KTitle>{isCreate ? 'Deck not found' : 'Playlist not found'}</KTitle>
        )}
      </div>
    </DefaultLayout>
  );
}
