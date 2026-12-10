import { KButton } from 'figmaclone-uikit';

type OnlineDeckButtonsProps = {
  /** The user's own deck: "Publish" or "Unpublish" too */
  isOwn: boolean;
  isPublic: boolean;
  publishing: boolean;
  onTogglePublic: () => void;
  onCreateOfflineCopy: () => void;
};

/** Deck page buttons of an online deck, after "Save" */
export function OnlineDeckButtons(props: OnlineDeckButtonsProps) {
  return (
    <>
      {props.isOwn && (
        <KButton
          iconLeft={props.isPublic ? 'eye-slash' : 'globe'}
          presetStyle="SECONDARY"
          disabled={props.publishing}
          title={
            props.isPublic
              ? 'Make the deck private: only you can see it'
              : 'Make the deck public: other users can find and use it'
          }
          onClick={props.onTogglePublic}
        >
          {props.isPublic ? 'Unpublish' : 'Publish'}
        </KButton>
      )}
    </>
  );
}
