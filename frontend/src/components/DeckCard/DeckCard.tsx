import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { deckController } from '../../api/deckController';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { getCreatePlaylistUrl } from '../../utils/getCreatePlaylistUrl';
import { isLocalDeck } from '../../utils/isLocalDeck';
import { errorToMessage, showErrorAlert, showSuccessAlert } from '../Alert/showAlert';
import { ListCard } from '../ListCard/ListCard';
import type { ListCardAction } from '../ListCard/types';
import type { DeckCardProps } from './types';

/** Card click opens the deck page. "Update" is shown when the server has a newer version */
export function DeckCard({ deck, serverVersion, onUpdated }: DeckCardProps) {
  const navigate = useNavigate();
  const [updating, setUpdating] = useState(false);
  const canUpdate =
    !isLocalDeck(deck) && serverVersion !== undefined && serverVersion > deck.version;

  const update = async () => {
    setUpdating(true);
    try {
      const fresh = await deckController.getFull(deck.id);
      onUpdated(fresh);
      showSuccessAlert({ title: `"${fresh.name}" updated to version ${fresh.version}` });
    } catch (err) {
      showErrorAlert({ title: 'Could not update the deck', content: errorToMessage(err) });
    } finally {
      setUpdating(false);
    }
  };

  const actions: ListCardAction[] = [
    {
      label: 'Create playlist',
      icon: 'square-plus',
      onClick: () => navigate(getCreatePlaylistUrl(deck.id)),
    },
  ];
  if (canUpdate) {
    actions.push({
      label: `Update to version ${serverVersion}`,
      icon: 'cloud-arrow-down',
      onClick: () => void update(),
      disabled: updating,
    });
  }

  return (
    <ListCard
      title={deck.name}
      description={deck.description}
      to={replaceRouteParams('DECK', { id: deck.id })}
      actions={actions}
    />
  );
}
