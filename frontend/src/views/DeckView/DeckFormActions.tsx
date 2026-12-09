import type { DeckFullDto } from '@repeater/shared';
import { KButton } from 'figmaclone-uikit';
import { useSelector } from 'react-redux';
import { useCurrentUserId } from '../../hooks/useCurrentUserId';
import { selectIsLoggedIn } from '../../store/auth';
import { isOwnDeck } from '../../utils/isOwnDeck';

type DeckFormActionsProps = {
  deck: DeckFullDto;
  isCreate: boolean;
  /** New deck created on the server: only "Create online" */
  isOnline: boolean;
  saveLabel: string;
  canSave: boolean;
  onSave: () => void;
  creating: boolean;
  onCreateOnline: () => void;
  publishing: boolean;
  onPublish: () => void;
};

/** Buttons at the bottom of the deck page */
export function DeckFormActions(props: DeckFormActionsProps) {
  const { deck, isCreate, isOnline, saveLabel, canSave } = props;
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const userId = useCurrentUserId();

  return (
    <div className="form-actions">
      {isOnline ? (
        <KButton
          iconLeft="cloud-arrow-up"
          disabled={!isLoggedIn || props.creating || !canSave}
          title={
            isLoggedIn
              ? 'Create the deck on the server'
              : 'Sign in to create online'
          }
          onClick={props.onCreateOnline}
        >
          {saveLabel}
        </KButton>
      ) : (
        <KButton
          iconLeft={isCreate ? 'plus' : 'floppy-disk'}
          disabled={!canSave}
          onClick={props.onSave}
        >
          {saveLabel}
        </KButton>
      )}
      {!isCreate && (
        <KButton
          iconLeft="cloud-arrow-up"
          presetStyle="SECONDARY"
          disabled={!isLoggedIn || props.publishing || !canSave}
          title={
            !isLoggedIn
              ? 'Sign in to publish'
              : isOwnDeck(deck, userId)
                ? 'Update your published deck'
                : 'Publish as your new deck'
          }
          onClick={props.onPublish}
        >
          Publish
        </KButton>
      )}
    </div>
  );
}
