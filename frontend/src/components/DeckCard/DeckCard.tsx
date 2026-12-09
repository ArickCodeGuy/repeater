import { useNavigate } from 'react-router-dom';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { getCreatePlaylistUrl } from '../../utils/getCreatePlaylistUrl';
import { ListCard } from '../ListCard/ListCard';
import { showDeleteDeckPopup } from '../Popup/showPopup';
import type { ListCardAction } from '../ListCard/types';
import type { DeckCardProps } from './types';

/** Card click opens the deck page. "Delete deck" asks to confirm first */
export function DeckCard({ deck }: DeckCardProps) {
  const navigate = useNavigate();

  const actions: ListCardAction[] = [
    {
      label: 'Create playlist',
      icon: 'square-plus',
      onClick: () => navigate(getCreatePlaylistUrl(deck.id)),
    },
    {
      label: 'Delete deck',
      icon: 'trash',
      onClick: () => showDeleteDeckPopup(deck.id, deck.name),
    },
  ];

  return (
    <ListCard
      title={deck.name}
      description={deck.description}
      to={replaceRouteParams('DECK', { id: deck.id })}
      actions={actions}
    />
  );
}
