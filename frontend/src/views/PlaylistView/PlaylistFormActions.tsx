import { KButton } from 'figmaclone-uikit';
import { useSelector } from 'react-redux';
import { selectIsLoggedIn } from '../../store/auth';
import type { ShuffleMode } from './useShuffleAndPlay';

type PlaylistFormActionsProps = {
  /** New playlist: only "Create" */
  isCreate: boolean;
  /** Online playlist: a new one has only "Create online" */
  isOnline: boolean;
  creating: boolean;
  /** Saving or resetting progress */
  saving: boolean;
  onCreateOnline: () => void;
  canSave: boolean;
  /** Saved with at least one added card */
  canPlay: boolean;
  hasProgress: boolean;
  onSave: () => void;
  onResetProgress: () => void;
  onShuffleAndPlay: (mode: ShuffleMode) => void;
};

/** Buttons at the bottom of the playlist page */
export function PlaylistFormActions(props: PlaylistFormActionsProps) {
  const { isCreate, canSave, canPlay, hasProgress } = props;
  const isLoggedIn = useSelector(selectIsLoggedIn);

  if (props.isOnline && isCreate) {
    return (
      <div className="form-actions">
        <KButton
          iconLeft="cloud-arrow-up"
          disabled={!isLoggedIn || props.creating || !canSave}
          title={
            isLoggedIn
              ? 'Create the playlist on the server'
              : 'Sign in to create online'
          }
          onClick={props.onCreateOnline}
        >
          Create online
        </KButton>
      </div>
    );
  }

  return (
    <div className="form-actions">
      <KButton
        iconLeft={isCreate ? 'plus' : 'floppy-disk'}
        disabled={!canSave || props.saving}
        onClick={props.onSave}
      >
        {isCreate ? 'Create' : 'Save'}
      </KButton>
      {!isCreate && (
        <>
          <KButton
            iconLeft="rotate-left"
            presetStyle="SECONDARY"
            disabled={!hasProgress || props.saving}
            title={
              hasProgress
                ? "Delete the practice stats of this playlist's cards"
                : 'No progress yet'
            }
            onClick={props.onResetProgress}
          >
            Reset progress
          </KButton>
          <KButton
            iconLeft="shuffle"
            presetStyle="SECONDARY"
            disabled={!canPlay || props.saving}
            title="Save, shuffle the added cards randomly and play"
            onClick={() => props.onShuffleAndPlay('random')}
          >
            Shuffle and play
          </KButton>
          <KButton
            iconLeft="shuffle"
            presetStyle="SECONDARY"
            disabled={!canPlay || props.saving}
            title="Save, put the least successful cards first and play"
            onClick={() => props.onShuffleAndPlay('byHardness')}
          >
            Shuffle by hardness and play
          </KButton>
        </>
      )}
    </div>
  );
}
