import type { DeckFullDto } from '@repeater/shared';
import { KButton, KTitle } from 'figmaclone-uikit';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { CreateCardPopup } from '../../components/CreateCardPopup/CreateCardPopup';
import { DeckItemsTable } from '../../components/DeckItemsTable/DeckItemsTable';
import { NameDescriptionFields } from '../../components/NameDescriptionFields/NameDescriptionFields';
import { useCurrentUserId } from '../../hooks/useCurrentUserId';
import { selectIsLoggedIn } from '../../store/auth';
import { isOwnDeck } from '../../utils/isOwnDeck';
import { useDeckForm } from './useDeckForm';

type DeckFormProps = {
  deck: DeckFullDto;
  /** New deck: saving creates it, publishing is not available yet */
  isCreate: boolean;
};

export function DeckForm({ deck, isCreate }: DeckFormProps) {
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const userId = useCurrentUserId();
  const {
    name,
    setName,
    description,
    setDescription,
    items,
    addCard,
    publishEdited,
    publishing,
    save,
  } = useDeckForm(deck, isCreate);
  const [isCreateCardShown, setCreateCardShown] = useState(false);

  const actions = (
    <div className="form-actions">
      <KButton iconLeft="floppy-disk" disabled={!name.trim()} onClick={save}>
        Save
      </KButton>
      {!isCreate && (
        <KButton
          iconLeft="cloud-arrow-up"
          presetStyle="SECONDARY"
          disabled={!isLoggedIn || publishing || !name.trim()}
          title={
            !isLoggedIn
              ? 'Sign in to publish'
              : isOwnDeck(deck, userId)
                ? 'Update your published deck'
                : 'Publish as your new deck'
          }
          onClick={() => void publishEdited()}
        >
          Publish
        </KButton>
      )}
    </div>
  );

  return (
    <>
      <KTitle>{isCreate ? 'New deck' : name || 'Untitled deck'}</KTitle>
      <NameDescriptionFields
        id={isCreate ? 'New' : String(deck.id)}
        name={name}
        description={description}
        onNameChange={setName}
        onDescriptionChange={setDescription}
      />
      <KTitle
        actions={[
          {
            iconLeft: 'plus',
            title: 'Create new card',
            onClick: () => setCreateCardShown(true),
          },
        ]}
      >
        Cards ({items.length})
      </KTitle>
      <DeckItemsTable items={items} />
      {actions}
      <CreateCardPopup
        isShown={isCreateCardShown}
        close={() => setCreateCardShown(false)}
        onCreate={addCard}
      />
    </>
  );
}
