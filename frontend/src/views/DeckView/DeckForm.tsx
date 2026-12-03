import type { DeckFullDto } from '@repeater/shared';
import { KButton, KTitle } from 'figmaclone-uikit';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { showSuccessAlert } from '../../components/Alert/showAlert';
import { DeckItemsTable } from '../../components/DeckItemsTable/DeckItemsTable';
import { NameDescriptionFields } from '../../components/NameDescriptionFields/NameDescriptionFields';
import { useCurrentUserId } from '../../hooks/useCurrentUserId';
import { usePublishDeck } from '../../hooks/usePublishDeck';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import {
  addLocalDeck,
  findLocalDeck,
  saveLocalDeck,
} from '../../storage/localDecksStorage';
import { selectIsLoggedIn } from '../../store/auth';
import { isOwnDeck } from '../../utils/isOwnDeck';

type DeckFormProps = {
  deck: DeckFullDto;
  /** New deck: saving creates it, publishing is not available yet */
  isCreate: boolean;
};

export function DeckForm({ deck, isCreate }: DeckFormProps) {
  const navigate = useNavigate();
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const userId = useCurrentUserId();
  const { publish, publishing } = usePublishDeck();
  const [name, setName] = useState(deck.name);
  const [description, setDescription] = useState(deck.description);

  /** Stored deck with the form's values. Read again: it may have changed since the page opened */
  const edited = (): DeckFullDto => ({
    ...(findLocalDeck(deck.id) ?? deck),
    name,
    description,
  });

  const save = () => {
    if (isCreate) {
      const created = addLocalDeck(name.trim(), description);
      navigate(replaceRouteParams('DECK', { id: created.id }));
    } else {
      saveLocalDeck(edited());
    }
    showSuccessAlert({ title: 'Deck saved' });
  };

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
          onClick={() => void publish(edited())}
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
      <KTitle>Cards ({deck.items.length})</KTitle>
      <DeckItemsTable items={deck.items} />
      {actions}
    </>
  );
}
