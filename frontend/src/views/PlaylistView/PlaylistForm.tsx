import type { PlaylistFullDto } from '@repeater/shared';
import { KButton, KTitle } from 'figmaclone-uikit';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { NameDescriptionFields } from '../../components/NameDescriptionFields/NameDescriptionFields';
import { PlaylistStats } from '../../components/PlaylistStats/PlaylistStats';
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
  const { item_stats, play_count, total_time } = form.stats;
  const hasProgress = item_stats.length > 0 || play_count > 0 || total_time > 0;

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
          disabled={!hasProgress}
          title={
            hasProgress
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
      <KTitle>{isCreate ? 'New playlist' : 'Editing playlist'}</KTitle>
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
      {!isCreate && (
        <>
          <KTitle>Stats</KTitle>
          <PlaylistStats stats={form.stats} items={form.items} />
        </>
      )}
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
