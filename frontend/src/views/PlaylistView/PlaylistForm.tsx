import type { PlaylistFullDto } from '@repeater/shared';
import { KButton, KTitle } from 'figmaclone-uikit';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { NameDescriptionFields } from '../../components/NameDescriptionFields/NameDescriptionFields';
import { ResetProgressPopup } from '../../components/ResetProgressPopup/ResetProgressPopup';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { AddedCardsSection } from './AddedCardsSection';
import { DeletedCardsSection } from './DeletedCardsSection';
import { usePlaylistForm } from './usePlaylistForm';

type PlaylistFormProps = {
  playlist: PlaylistFullDto;
  /** New playlist: saving creates it */
  isCreate: boolean;
};

export function PlaylistForm({ playlist, isCreate }: PlaylistFormProps) {
  const form = usePlaylistForm(playlist, isCreate);
  const { deck, name, setName, description, setDescription, save } = form;
  const [isResetShown, setResetShown] = useState(false);

  const actions = (
    <div className="form-actions">
      <KButton
        iconLeft={isCreate ? 'plus' : 'floppy-disk'}
        disabled={!name.trim()}
        onClick={save}
      >
        {isCreate ? 'Create' : 'Save locally'}
      </KButton>
      {!isCreate && (
        <KButton
          iconLeft="rotate-left"
          presetStyle="SECONDARY"
          disabled={!form.stats.item_stats.length}
          title={
            form.stats.item_stats.length
              ? "Delete the practice stats of this playlist's cards"
              : 'No progress yet'
          }
          onClick={() => setResetShown(true)}
        >
          Reset progress
        </KButton>
      )}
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
      <AddedCardsSection form={form} />
      <DeletedCardsSection form={form} />
      {actions}
      <ResetProgressPopup
        isShown={isResetShown}
        close={() => setResetShown(false)}
        name={name || playlist.name}
        onConfirm={form.resetProgress}
      />
    </>
  );
}
