import type { DeckFullDto } from '@repeater/shared';
import { KTitle } from 'figmaclone-uikit';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { NameDescriptionFields } from '../../components/NameDescriptionFields/NameDescriptionFields';
import { useCurrentUserId } from '../../hooks/useCurrentUserId';
import { isLocalDeck } from '../../utils/isLocalDeck';
import { isOwnDeck } from '../../utils/isOwnDeck';
import { sectionCrumb } from '../../utils/sectionCrumb';
import { DeckCardsSection } from './DeckCardsSection';
import { DeckFormActions, type DeckFormMode } from './DeckFormActions';
import { useCreateOfflineCopy } from './useCreateOfflineCopy';
import { useCreateOnlineDeck } from './useCreateOnlineDeck';
import { useDeckForm } from './useDeckForm';

type DeckFormProps = {
  /** Local deck from this browser, or online deck from the server */
  deck: DeckFullDto;
  /** New deck: saving creates it */
  isCreate: boolean;
  /** New deck created on the server ("Create online"), not in this browser */
  isOnline?: boolean;
};

const TITLES: Record<DeckFormMode, string> = {
  createOnline: 'New online deck',
  create: 'New deck',
  local: 'Editing deck',
  own: 'Editing online deck',
  readOnly: 'Viewing deck',
};

/** Online decks of other users are read only */
export function DeckForm({ deck, isCreate, isOnline = false }: DeckFormProps) {
  const userId = useCurrentUserId();
  const { createOnline, creating } = useCreateOnlineDeck();
  const createOfflineCopy = useCreateOfflineCopy();
  const mode: DeckFormMode = isOnline
    ? 'createOnline'
    : isCreate
      ? 'create'
      : isLocalDeck(deck)
        ? 'local'
        : isOwnDeck(deck, userId)
          ? 'own'
          : 'readOnly';
  const readOnly = mode === 'readOnly';
  const saveLabel =
    mode === 'createOnline' ? 'Create online' : isCreate ? 'Create' : 'Save';
  const form = useDeckForm(deck, isCreate, saveLabel);

  return (
    <>
      <Breadcrumbs
        items={[
          sectionCrumb(mode !== 'create' && mode !== 'local'),
          { label: isCreate ? TITLES[mode] : deck.name },
        ]}
      />
      <KTitle>{TITLES[mode]}</KTitle>
      <NameDescriptionFields
        name={form.name}
        description={form.description}
        onNameChange={form.setName}
        onDescriptionChange={form.setDescription}
        disabled={readOnly}
      />
      <DeckCardsSection
        items={form.items}
        addCard={form.addCard}
        updateItem={form.updateItem}
        deleteItems={form.deleteItems}
        readOnly={readOnly}
      />
      <DeckFormActions
        mode={mode}
        saveLabel={saveLabel}
        canSave={form.name.trim() !== ''}
        onSave={form.save}
        sending={form.sending || creating}
        onCreateOnline={() =>
          void createOnline(form.name, form.description, form.items)
        }
        onUpload={form.upload}
        isPublic={form.isPublic}
        publishing={form.publishing}
        onTogglePublic={form.togglePublic}
        onCreateOfflineCopy={() =>
          createOfflineCopy({
            name: form.name,
            description: form.description,
            items: form.items,
          })
        }
      />
    </>
  );
}
