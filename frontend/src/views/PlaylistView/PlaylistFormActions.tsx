import { KButton } from 'figmaclone-uikit';
import type { ShuffleMode } from './useShuffleAndPlay';

type PlaylistFormActionsProps = {
  /** New playlist: only "Create" */
  isCreate: boolean;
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

  return (
    <div className="form-actions">
      <KButton
        iconLeft={isCreate ? 'plus' : 'floppy-disk'}
        disabled={!canSave}
        onClick={props.onSave}
      >
        {isCreate ? 'Create' : 'Save locally'}
      </KButton>
      {!isCreate && (
        <>
          <KButton
            iconLeft="rotate-left"
            presetStyle="SECONDARY"
            disabled={!hasProgress}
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
            disabled={!canPlay}
            title="Save, shuffle the added cards randomly and play"
            onClick={() => props.onShuffleAndPlay('random')}
          >
            Shuffle and play
          </KButton>
          <KButton
            iconLeft="shuffle"
            presetStyle="SECONDARY"
            disabled={!canPlay}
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
