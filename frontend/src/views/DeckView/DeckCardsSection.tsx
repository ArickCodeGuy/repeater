import { MAX_DECK_ITEMS, type DeckItemDto } from '@repeater/shared';
import { KTitle } from 'react-uikit';
import { useState } from 'react';
import { showErrorAlert } from '../../components/Alert/showAlert';
import { CreateCardPopup } from '../../components/CreateCardPopup/CreateCardPopup';
import { DECK_ITEMS_LIMIT_MESSAGE } from '../../storage/LimitError';
import { DeckCardsTable } from './DeckCardsTable';
import { useEditCard } from './useEditCard';

type Id = DeckItemDto['id'];

type DeckCardsSectionProps = {
  items: DeckItemDto[];
  addCard: (question: string, answer: string) => void;
  updateItem: (id: Id, question: string, answer: string) => void;
  deleteItems: (ids: Id[]) => void;
  /** Someone else's deck: cards can't be added, edited or deleted */
  readOnly?: boolean;
};

/** "Cards": title with "Create new card", the cards table, new card and edit card popups */
export function DeckCardsSection({
  items,
  addCard,
  updateItem,
  deleteItems,
  readOnly = false,
}: DeckCardsSectionProps) {
  const [isCreateCardShown, setCreateCardShown] = useState(false);
  const edit = useEditCard(items);

  /** The new card popup, unless the deck is full */
  const openCreateCard = () => {
    if (items.length < MAX_DECK_ITEMS) setCreateCardShown(true);
    else
      showErrorAlert({
        title: 'Deck is full',
        content: DECK_ITEMS_LIMIT_MESSAGE,
      });
  };

  return (
    <>
      <KTitle
        actionsPresetStyle="SECONDARY"
        actions={
          readOnly
            ? []
            : [
                {
                  iconLeft: 'plus',
                  title: 'Create new card',
                  onClick: openCreateCard,
                },
              ]
        }
      >
        Cards ({items.length})
      </KTitle>
      <DeckCardsTable
        items={items}
        onEdit={edit.open}
        deleteItems={deleteItems}
        readOnly={readOnly}
      />
      <CreateCardPopup
        isShown={isCreateCardShown}
        close={() => setCreateCardShown(false)}
        onSubmit={addCard}
      />
      {edit.card && (
        <CreateCardPopup
          key={edit.key}
          isShown={edit.isShown}
          close={edit.close}
          card={edit.card}
          onSubmit={(question, answer) =>
            edit.card && updateItem(edit.card.id, question, answer)
          }
        />
      )}
    </>
  );
}
