import type { DeckDto } from '@repeater/shared';
import { useState } from 'react';
import { useCurrentUserId } from '../../hooks/useCurrentUserId';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { ListCard } from '../ListCard/ListCard';
import type { ListCardAction } from '../ListCard/types';
import '../ListCard/styles.scss';
import { DeleteOnlineDeckPopup } from './DeleteOnlineDeckPopup';
import { useOnlineDeckActions } from './useOnlineDeckActions';

type OnlineDeckListProps = {
  decks: DeckDto[];
  /** Called after a deck is removed from the account or deleted */
  onChanged: () => void;
};

/**
 * Decks saved to the account. Each opens the deck page (read only for other users' decks).
 * Same actions as local decks; "Delete deck" (own decks only) deletes it from the server
 */
export function OnlineDeckList({ decks, onChanged }: OnlineDeckListProps) {
  const userId = useCurrentUserId();
  const { busyId, createPlaylist, downloadJson } =
    useOnlineDeckActions(onChanged);
  const [deleting, setDeleting] = useState<DeckDto | null>(null);

  if (!decks.length) {
    return <p className="ListCard-empty">No online decks yet</p>;
  }

  return (
    <div className="OnlineDeckList ListCard-grid">
      {decks.map((deck) => {
        const busy = busyId === deck.id;
        const action = (
          label: string,
          icon: ListCardAction['icon'],
          run: () => void,
        ) => ({
          label,
          icon,
          onClick: run,
          disabled: busy,
        });
        const actions: ListCardAction[] = [
          action('Create playlist', 'plus', () => void createPlaylist(deck)),
          action(
            'Download as JSON',
            'file-arrow-down',
            () => void downloadJson(deck),
          ),
          ...(deck.user_id === userId
            ? [action('Delete deck', 'trash', () => setDeleting(deck))]
            : []),
        ];
        return (
          <ListCard
            key={deck.id}
            title={deck.name}
            description={[
              deck.is_public ? 'Public' : 'Private',
              deck.description,
            ]
              .filter(Boolean)
              .join(' · ')}
            to={replaceRouteParams('DECK', { id: deck.id })}
            actions={actions}
          />
        );
      })}
      <DeleteOnlineDeckPopup
        deck={deleting}
        close={() => setDeleting(null)}
        onDeleted={onChanged}
      />
    </div>
  );
}
