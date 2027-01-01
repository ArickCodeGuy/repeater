import { KTitle } from 'react-uikit';
import { ConfirmPopup } from '../../components/ConfirmPopup/ConfirmPopup';
import type { DeckItemsTableActions } from '../../components/DeckItemsTable/types';
import { useConfirm } from '../../hooks/useConfirm';
import { getDeckItemsByIds } from '../../utils/getDeckItemsByIds';
import { removeAllDeletedQuestion } from './cardQuestions';
import { DeletedCardsTable } from './DeletedCardsTable';
import type { usePlaylistForm } from './usePlaylistForm';

type DeletedCardsSectionProps = {
  form: ReturnType<typeof usePlaylistForm>;
  /** Row actions on the card in the deck, after the playlist ones */
  itemActions: DeckItemsTableActions;
};

/** "Deleted cards": cards "Add all" skips. Move them back to "Added cards", or remove them from the list */
export function DeletedCardsSection({
  form,
  itemActions,
}: DeletedCardsSectionProps) {
  const deletedItems = getDeckItemsByIds(form.deck, form.deletedItems);
  const confirm = useConfirm();

  const askRemoveAll = () => {
    if (!deletedItems.length) return;
    confirm.ask(
      removeAllDeletedQuestion(deletedItems.length, form.removeAllDeleted),
    );
  };

  return (
    <>
      <KTitle
        actionsPresetStyle="SECONDARY"
        actions={[
          { iconLeft: 'trash', title: 'Remove all', onClick: askRemoveAll },
        ]}
      >
        Deleted cards ({deletedItems.length})
      </KTitle>
      <DeletedCardsTable
        items={deletedItems}
        form={form}
        itemActions={itemActions}
      />
      {confirm.popupProps && <ConfirmPopup {...confirm.popupProps} />}
    </>
  );
}
