import type { DeckFullDto } from '@repeater/shared';
import { KTitle } from 'figmaclone-uikit';
import { NameDescriptionFields } from '../../components/NameDescriptionFields/NameDescriptionFields';
import { DeckCardsSection } from './DeckCardsSection';
import { DeckFormActions } from './DeckFormActions';
import { useCreateOnlineDeck } from './useCreateOnlineDeck';
import { useDeckForm } from './useDeckForm';

type DeckFormProps = {
  deck: DeckFullDto;
  /** New deck: saving creates it, publishing is not available yet */
  isCreate: boolean;
  /** New deck created on the server ("Create online"), not in this browser */
  isOnline?: boolean;
};

export function DeckForm({ deck, isCreate, isOnline = false }: DeckFormProps) {
  const { createOnline, creating } = useCreateOnlineDeck();
  const saveLabel = isOnline ? 'Create online' : isCreate ? 'Create' : 'Save';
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
  } = useDeckForm(deck, isCreate, saveLabel);

  return (
    <>
      <KTitle>
        {isOnline ? 'New online deck' : isCreate ? 'New deck' : 'Editing deck'}
      </KTitle>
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
      <DeckFormActions
        deck={deck}
        isCreate={isCreate}
        isOnline={isOnline}
        saveLabel={saveLabel}
        canSave={name.trim() !== ''}
        onSave={save}
        creating={creating}
        onCreateOnline={() => void createOnline(name, description, items)}
        publishing={publishing}
        onPublish={() => void publishEdited()}
      />
    </>
  );
}
