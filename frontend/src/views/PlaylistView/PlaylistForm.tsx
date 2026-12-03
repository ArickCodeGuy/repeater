import type { Playlist } from '@repeater/shared';
import { KButton, KTitle } from 'figmaclone-uikit';
import { Link } from 'react-router-dom';
import { DeckItemsTable } from '../../components/DeckItemsTable/DeckItemsTable';
import { NameDescriptionFields } from '../../components/NameDescriptionFields/NameDescriptionFields';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { getDeckItemsByIds } from '../../utils/getDeckItemsByIds';
import { getSuccessRate } from '../../utils/getSuccessRate';
import { usePlaylistForm } from './usePlaylistForm';

type PlaylistFormProps = {
  playlist: Playlist;
  /** New playlist: saving creates it */
  isCreate: boolean;
};

export function PlaylistForm({ playlist, isCreate }: PlaylistFormProps) {
  const {
    deck,
    name,
    setName,
    description,
    setDescription,
    items,
    addAll,
    save,
  } = usePlaylistForm(playlist, isCreate);

  const addedItems = getDeckItemsByIds(deck, items);
  const deletedItems = getDeckItemsByIds(deck, playlist.deleted_items);
  const stats = new Map(
    playlist.stats.item_stats.map((stat) => [stat.id, stat]),
  );
  const successRates = new Map(
    addedItems.map((item) => [item.id, getSuccessRate(stats.get(item.id))]),
  );

  const actions = (
    <div className="form-actions">
      <KButton iconLeft="floppy-disk" disabled={!name.trim()} onClick={save}>
        Save
      </KButton>
    </div>
  );

  return (
    <>
      <KTitle>{isCreate ? 'New playlist' : name || 'Untitled playlist'}</KTitle>
      <NameDescriptionFields
        id={isCreate ? 'New' : String(playlist.id)}
        name={name}
        description={description}
        onNameChange={setName}
        onDescriptionChange={setDescription}
      />
      <div className="deck-link">
        Deck:{' '}
        <Link to={replaceRouteParams('DECK', { id: playlist.deck_id })}>
          {deck ? deck.name : 'Not downloaded'} (#{playlist.deck_id})
        </Link>
      </div>
      <KTitle
        actions={[
          // Add all
          { iconLeft: 'square-plus', onClick: addAll },
        ]}
      >
        Added cards ({addedItems.length})
      </KTitle>
      <DeckItemsTable items={addedItems} successRates={successRates} />
      <KTitle>Deleted cards ({deletedItems.length})</KTitle>
      <DeckItemsTable items={deletedItems} />
      {actions}
    </>
  );
}
