import type { DeckItemDto } from '@repeater/shared';
import { useState } from 'react';
import { CreateCardPopup } from '../../components/CreateCardPopup/CreateCardPopup';
import type { DeckItemsTableActions } from '../../components/DeckItemsTable/types';
import { useEditCard } from '../DeckView/useEditCard';
import { AddedCardsSection } from './AddedCardsSection';
import { DeleteDeckItemPopup } from './DeleteDeckItemPopup';
import { DeletedCardsSection } from './DeletedCardsSection';
import { useDeckItemEdits } from './useDeckItemEdits';
import type { usePlaylistForm } from './usePlaylistForm';

type PlaylistCardsSectionsProps = {
  form: ReturnType<typeof usePlaylistForm>;
  isOnline: boolean;
};

/**
 * "Added cards" and "Deleted cards". When the deck can be edited (offline playlist,
 * or the user's own online deck) their rows can also update or delete the card in the deck
 */
export function PlaylistCardsSections({
  form,
  isOnline,
}: PlaylistCardsSectionsProps) {
  const { deck } = form;
  const edits = useDeckItemEdits({
    deck,
    setDeck: form.setDeck,
    isOnline,
    forgetItems: form.forgetItems,
  });
  const edit = useEditCard(deck?.items ?? []);
  const [deleting, setDeleting] = useState<DeckItemDto>();
  const [isDeleteShown, setDeleteShown] = useState(false);
  const findItem = (key: string) =>
    deck?.items.find((item) => item.id === Number(key));

  const itemActions: DeckItemsTableActions = edits.canEdit
    ? [
        {
          icon: 'pen',
          title: 'Update item in deck',
          action: (row) => edit.open(Number(row.key)),
        },
        {
          icon: 'trash',
          title: 'Delete item from deck',
          action: (row) => {
            setDeleting(findItem(row.key));
            setDeleteShown(true);
          },
        },
      ]
    : [];

  const confirmDelete = async () => {
    if (deleting && (await edits.deleteItem(deleting.id))) {
      setDeleteShown(false);
    }
  };

  return (
    <>
      <AddedCardsSection form={form} itemActions={itemActions} />
      <DeletedCardsSection form={form} itemActions={itemActions} />
      {edit.card && (
        <CreateCardPopup
          key={edit.key}
          isShown={edit.isShown}
          close={edit.close}
          card={edit.card}
          onSubmit={(question, answer) =>
            edit.card && void edits.updateItem(edit.card.id, question, answer)
          }
        />
      )}
      <DeleteDeckItemPopup
        isShown={isDeleteShown}
        close={() => setDeleteShown(false)}
        item={deleting}
        deckName={deck?.name}
        isOnline={isOnline}
        busy={edits.busy}
        onConfirm={() => void confirmDelete()}
      />
    </>
  );
}
