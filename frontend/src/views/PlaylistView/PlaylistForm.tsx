import type { PlaylistFullDto } from '@repeater/shared';
import { KTitle } from 'figmaclone-uikit';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { NameDescriptionFields } from '../../components/NameDescriptionFields/NameDescriptionFields';
import { PlaylistStats } from '../../components/PlaylistStats/PlaylistStats';
import { ResetProgressPopup } from '../../components/ResetProgressPopup/ResetProgressPopup';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { AddedCardsSection } from './AddedCardsSection';
import { DeletedCardsSection } from './DeletedCardsSection';
import { PlaylistFormActions } from './PlaylistFormActions';
import { usePlaylistForm } from './usePlaylistForm';
import { useShuffleAndPlay } from './useShuffleAndPlay';

type PlaylistFormProps = {
  playlist: PlaylistFullDto;
  /** New playlist: saving creates it */
  isCreate: boolean;
};

export function PlaylistForm({ playlist, isCreate }: PlaylistFormProps) {
  const form = usePlaylistForm(playlist, isCreate);
  const { deck, name, setName, description, setDescription, save } = form;
  const [isResetShown, setResetShown] = useState(false);
  const shuffleAndPlay = useShuffleAndPlay(playlist.id, save);
  const { item_stats, play_count, total_time } = form.stats;
  const hasProgress = item_stats.length > 0 || play_count > 0 || total_time > 0;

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
      <PlaylistFormActions
        isCreate={isCreate}
        canSave={name.trim() !== ''}
        canPlay={name.trim() !== '' && form.items.length > 0}
        hasProgress={hasProgress}
        onSave={() => save()}
        onResetProgress={() => setResetShown(true)}
        onShuffleAndPlay={shuffleAndPlay}
      />
      <ResetProgressPopup
        isShown={isResetShown}
        close={() => setResetShown(false)}
        name={name || playlist.name}
        onConfirm={form.resetProgress}
      />
    </>
  );
}
