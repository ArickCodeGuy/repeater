import { KTitle } from 'react-uikit';
import { useState } from 'react';
import { AddFromDeckPopup } from '../../components/AddFromDeckPopup/AddFromDeckPopup';
import { ConfirmPopup } from '../../components/ConfirmPopup/ConfirmPopup';
import { InfoTooltip } from '../../components/InfoTooltip/InfoTooltip';
import type { DeckItemsTableActions } from '../../components/DeckItemsTable/types';
import { useConfirm } from '../../hooks/useConfirm';
import { getAddableItemIds } from '../../utils/getAddableItemIds';
import { getDeckItemsByIds } from '../../utils/getDeckItemsByIds';
import { getLastPlaySuccess } from '../../utils/getLastPlaySuccess';
import { getSuccessRate } from '../../utils/getSuccessRate';
import { AddedCardsTable } from './AddedCardsTable';
import { AddedCardsTooltip } from './AddedCardsTooltip';
import { addAllQuestion, removeAllQuestion } from './cardQuestions';
import type { usePlaylistForm } from './usePlaylistForm';

type AddedCardsSectionProps = {
  form: ReturnType<typeof usePlaylistForm>;
  /** Row actions on the card in the deck (update, delete); empty when it can't be edited */
  itemActions: DeckItemsTableActions;
};

/** "Added cards": title actions (bulk ones ask first), table with success rates, "Add from deck" popup */
export function AddedCardsSection({
  form,
  itemActions,
}: AddedCardsSectionProps) {
  const [isAddShown, setAddShown] = useState(false);
  const [answersHidden, setAnswersHidden] = useState(false);
  const confirm = useConfirm();

  const addedItems = getDeckItemsByIds(form.deck, form.items);
  const stats = new Map(form.stats.item_stats.map((stat) => [stat.id, stat]));
  const successRates = new Map(
    addedItems.map((item) => [item.id, getSuccessRate(stats.get(item.id))]),
  );
  const lastPlays = new Map(
    addedItems.map((item) => [item.id, getLastPlaySuccess(stats.get(item.id))]),
  );
  // Only cards that are neither added nor deleted can be picked
  const availableItems = getDeckItemsByIds(
    form.deck,
    getAddableItemIds(form.deck, form.items, form.deletedItems),
  );

  const askRemoveAll = () => {
    if (!addedItems.length) return;
    confirm.ask(removeAllQuestion(addedItems.length, form.removeAll));
  };
  // Nothing to add: `addAll` shows why, no question needed
  const askAddAll = () => {
    if (!availableItems.length) return form.addAll();
    confirm.ask(
      addAllQuestion(availableItems.length, form.deck?.name, form.addAll),
    );
  };

  return (
    <>
      <KTitle
        actionsPresetStyle="SECONDARY"
        actions={[
          { iconLeft: 'trash', title: 'Remove all', onClick: askRemoveAll },
          {
            iconLeft: 'table-list',
            title: 'Add from deck',
            onClick: () => setAddShown(true),
          },
          { iconLeft: 'plus', title: 'Add all', onClick: askAddAll },
          {
            iconLeft: answersHidden ? 'eye' : 'eye-slash',
            title: answersHidden ? 'Show answers' : 'Hide answers',
            onClick: () => setAnswersHidden((hidden) => !hidden),
          },
        ]}
      >
        Added cards ({addedItems.length})
        <InfoTooltip>
          <AddedCardsTooltip canEditDeck={itemActions.length > 0} />
        </InfoTooltip>
      </KTitle>
      <AddedCardsTable
        items={addedItems}
        successRates={successRates}
        lastPlays={lastPlays}
        form={form}
        itemActions={itemActions}
        hideAnswers={answersHidden}
      />
      <AddFromDeckPopup
        isShown={isAddShown}
        close={() => setAddShown(false)}
        deckName={form.deck?.name}
        items={availableItems}
        onAdd={form.addFromTable}
      />
      {confirm.popupProps && <ConfirmPopup {...confirm.popupProps} />}
    </>
  );
}
