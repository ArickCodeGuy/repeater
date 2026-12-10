import { KButton } from 'figmaclone-uikit';
import { useSelector } from 'react-redux';
import { selectIsLoggedIn } from '../../store/auth';
import { OnlineDeckButtons } from './OnlineDeckButtons';

/**
 * - `createOnline`, `create`: new deck, on the server or in this browser
 * - `local`: deck stored only in this browser
 * - `own`: the user's online deck
 * - `readOnly`: another user's public online deck
 */
export type DeckFormMode =
  'createOnline' | 'create' | 'local' | 'own' | 'readOnly';

type DeckFormActionsProps = {
  mode: DeckFormMode;
  saveLabel: string;
  canSave: boolean;
  onSave: () => void;
  /** A request that saves the deck is running */
  sending: boolean;
  onCreateOnline: () => void;
  /** Local deck: creates a private online deck from it */
  onUpload: () => void;
  isPublic: boolean;
  publishing: boolean;
  /** Own online deck: "Publish" or "Unpublish" */
  onTogglePublic: () => void;
  /** Online deck: opens the local create page filled with it */
  onCreateOfflineCopy: () => void;
};

/** Buttons at the bottom of the deck page */
export function DeckFormActions(props: DeckFormActionsProps) {
  const { mode, saveLabel, canSave, sending } = props;
  const isLoggedIn = useSelector(selectIsLoggedIn);

  if (mode === 'createOnline') {
    return (
      <p className="form-actions">
        <KButton
          iconLeft="cloud-arrow-up"
          disabled={!isLoggedIn || sending || !canSave}
          title={
            isLoggedIn
              ? 'Create the deck on the server'
              : 'Sign in to create online'
          }
          onClick={props.onCreateOnline}
        >
          {saveLabel}
        </KButton>
      </p>
    );
  }

  return (
    <p className="form-actions">
      <KButton
        iconLeft={mode === 'create' ? 'plus' : 'floppy-disk'}
        disabled={mode === 'readOnly' || sending || !canSave}
        title={
          mode === 'readOnly' ? 'Only the owner can edit this deck' : undefined
        }
        onClick={props.onSave}
      >
        {saveLabel}
      </KButton>
      {mode === 'local' && (
        <KButton
          iconLeft="cloud-arrow-up"
          presetStyle="SECONDARY"
          disabled={!isLoggedIn || sending || !canSave}
          title={
            isLoggedIn
              ? 'Create a private online deck from this one'
              : 'Sign in to upload'
          }
          onClick={props.onUpload}
        >
          Upload online
        </KButton>
      )}
      {(mode === 'own' || mode === 'readOnly') && (
        <OnlineDeckButtons
          isOwn={mode === 'own'}
          isPublic={props.isPublic}
          publishing={props.publishing}
          onTogglePublic={props.onTogglePublic}
          onCreateOfflineCopy={props.onCreateOfflineCopy}
        />
      )}
      {mode !== 'create' && (
        <KButton
          iconLeft="download"
          presetStyle="SECONDARY"
          title="Open a new local deck with these fields, to keep in this browser"
          onClick={props.onCreateOfflineCopy}
        >
          Create offline copy
        </KButton>
      )}
    </p>
  );
}
