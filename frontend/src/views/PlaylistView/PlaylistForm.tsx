import type { Playlist } from '@repeater/shared';
import { KButton, KTitle } from 'figmaclone-uikit';
import { Link } from 'react-router-dom';
import { NameDescriptionFields } from '../../components/NameDescriptionFields/NameDescriptionFields';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { AddedCardsSection } from './AddedCardsSection';
import { DeletedCardsSection } from './DeletedCardsSection';
import { usePlaylistForm } from './usePlaylistForm';

type PlaylistFormProps = {
  playlist: Playlist;
  /** New playlist: saving creates it */
  isCreate: boolean;
};

export function PlaylistForm({ playlist, isCreate }: PlaylistFormProps) {
  const form = usePlaylistForm(playlist, isCreate);
  const { deck, name, setName, description, setDescription, save } = form;

  const actions = (
    <div className="form-actions">
      <KButton
        iconLeft={isCreate ? 'plus' : 'floppy-disk'}
        disabled={!name.trim()}
        onClick={save}
      >
        {isCreate ? 'Create' : 'Save locally'}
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
        <Link
          to={replaceRouteParams('DECK', { id: playlist.deck_id })}
          className="link"
        >
          {deck ? deck.name : 'Not downloaded'} (#{playlist.deck_id})
        </Link>
      </div>
      <AddedCardsSection playlist={playlist} form={form} />
      <DeletedCardsSection form={form} />
      {actions}
    </>
  );
}
