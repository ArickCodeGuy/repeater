import { useState } from 'react';
import { deckController } from '../../api/deckController';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { isLocalDeck } from '../../utils/isLocalDeck';
import { showErrorAlert, showSuccessAlert } from '../Alert/showAlert';
import { ListCard } from '../ListCard/ListCard';
import type { ListCardAction } from '../ListCard/types';
import type { DeckCardProps } from './types';

/** Card click opens the deck page. "Update" is shown when the server has a newer version */
export function DeckCard({ deck, serverVersion, onUpdated }: DeckCardProps) {
  const [updating, setUpdating] = useState(false);
  const canUpdate =
    !isLocalDeck(deck) && serverVersion !== undefined && serverVersion > deck.version;

  const update = async () => {
    setUpdating(true);
    try {
      const fresh = await deckController.getFull(deck.id);
      onUpdated(fresh);
      showSuccessAlert({ title: `"${fresh.name}" updated to version ${fresh.version}` });
    } catch {
      showErrorAlert({ title: 'Could not update the deck', content: 'Try again later' });
    } finally {
      setUpdating(false);
    }
  };

  const actions: ListCardAction[] = canUpdate
    ? [
        {
          label: `Update to version ${serverVersion}`,
          icon: 'cloud-arrow-down',
          onClick: () => void update(),
          disabled: updating,
        },
      ]
    : [];

  return (
    <ListCard
      title={deck.name}
      description={deck.description}
      to={replaceRouteParams('DECK', { id: deck.id })}
      actions={actions}
    />
  );
}
