import type { DeckFullDto, PlaylistFullDto } from '@repeater/shared';
import { KTitle } from 'react-uikit';
import { useState } from 'react';
import { PlaylistStats } from '../../components/PlaylistStats/PlaylistStats';
import { ResetProgressPopup } from '../../components/ResetProgressPopup/ResetProgressPopup';
import { AddedCardsSection } from './AddedCardsSection';
import { DeletedCardsSection } from './DeletedCardsSection';
import { PlaylistEditFields } from './PlaylistEditFields';
import { PlaylistFormActions } from './PlaylistFormActions';
import { PlaylistHeading } from './PlaylistHeading';
import { useChangeDraftDeck } from './useChangeDraftDeck';
import { useCreateOnlinePlaylist } from './useCreateOnlinePlaylist';
import { usePlaylistForm } from './usePlaylistForm';
import { useShuffleAndPlay } from './useShuffleAndPlay';

type PlaylistFormProps = {
  playlist: PlaylistFullDto;
  /** New playlist: saving creates it */
  isCreate: boolean;
  /**
   * Online playlist: its deck, fetched from the server. A new one is created there with
   * "Create online"; an existing one is saved there
   */
  onlineDeck?: DeckFullDto;
};

export function PlaylistForm({
  playlist,
  isCreate,
  onlineDeck,
}: PlaylistFormProps) {
  const isOnline = onlineDeck !== undefined;
  const form = usePlaylistForm(playlist, isCreate, onlineDeck);
  const { createOnline, creating } = useCreateOnlinePlaylist();
  const { deck, name, setName, description, setDescription, save } = form;
  const [isResetShown, setResetShown] = useState(false);
  const shuffleAndPlay = useShuffleAndPlay(playlist.id, save, isOnline);
  const { item_stats, play_count, total_time } = form.stats;
  const hasProgress = item_stats.length > 0 || play_count > 0 || total_time > 0;
  const changeDeck = useChangeDraftDeck(isOnline, playlist, form);

  return (
    <>
      <PlaylistHeading
        isCreate={isCreate}
        isOnline={isOnline}
        name={playlist.name}
      />
      <PlaylistEditFields
        name={name}
        description={description}
        onNameChange={setName}
        onDescriptionChange={setDescription}
        deckId={playlist.deck_id}
        deck={deck}
        isCreate={isCreate}
        online={isOnline}
        onDeckChange={changeDeck}
      />
      {!isCreate && (
        <>
          <KTitle>Stats</KTitle>
          <PlaylistStats stats={form.stats} items={form.items} />
        </>
      )}
      {/* A new playlist takes all cards of the deck: pick them once it exists */}
      {!isCreate && (
        <>
          <AddedCardsSection form={form} />
          <DeletedCardsSection form={form} />
        </>
      )}
      <PlaylistFormActions
        isCreate={isCreate}
        isOnline={isOnline}
        creating={creating}
        saving={form.saving}
        onCreateOnline={() =>
          void createOnline(
            {
              name,
              description,
              deck_id: playlist.deck_id,
              items: form.items,
              deleted_items: form.deletedItems,
            },
            form.stats,
          )
        }
        canSave={name.trim() !== ''}
        canPlay={name.trim() !== '' && form.items.length > 0}
        hasProgress={hasProgress}
        onSave={() => void save()}
        onResetProgress={() => setResetShown(true)}
        onShuffleAndPlay={shuffleAndPlay}
      />
      <ResetProgressPopup
        isShown={isResetShown}
        close={() => setResetShown(false)}
        name={name || playlist.name}
        onConfirm={() => void form.resetProgress()}
      />
    </>
  );
}
