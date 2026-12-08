import type { DeckFullDto } from '@repeater/shared';
import { KButton, KTitle } from 'figmaclone-uikit';
import { useSelector } from 'react-redux';
import { NameDescriptionFields } from '../../components/NameDescriptionFields/NameDescriptionFields';
import { useCurrentUserId } from '../../hooks/useCurrentUserId';
import { selectIsLoggedIn } from '../../store/auth';
import { isOwnDeck } from '../../utils/isOwnDeck';
import { DeckCardsSection } from './DeckCardsSection';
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
    updateItem,
    deleteItems,
    publishEdited,
    publishing,
    save,
  } = useDeckForm(deck, isCreate);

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
      <DeckCardsSection
        items={items}
        addCard={addCard}
        updateItem={updateItem}
        deleteItems={deleteItems}
      />
      {actions}
    </>
  );
}
