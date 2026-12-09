import type { DeckDto } from '@repeater/shared';
import { useState } from 'react';
import { useCurrentUserId } from '../../hooks/useCurrentUserId';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { findLocalDeck } from '../../storage/localDecksStorage';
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
 * Decks saved to the account. Downloaded ones open the deck page;
 * others have "Save locally", which stores the deck in this browser and opens it.
 * Same actions as local decks; "Delete deck" (own decks only) deletes it from the server
 */
export function OnlineDeckList({ decks, onChanged }: OnlineDeckListProps) {
  const userId = useCurrentUserId();
  const { busyId, download, createPlaylist, downloadJson, remove } =
    useOnlineDeckActions(onChanged);
  const [deleting, setDeleting] = useState<DeckDto | null>(null);

  if (!decks.length) {
    return <p className="ListCard-empty">No online decks yet</p>;
  }

  return (
    <div className="OnlineDeckList ListCard-grid">
      {decks.map((deck) => {
        const isDownloaded = findLocalDeck(deck.id) !== undefined;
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
          ...(isDownloaded
            ? []
            : [
                action(
                  'Save locally',
                  'cloud-arrow-down',
                  () => void download(deck),
                ),
              ]),
          action(
            'Download as JSON',
            'file-arrow-down',
            () => void downloadJson(deck),
          ),
          action('Remove from online decks', 'xmark', () => void remove(deck)),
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
            to={
              isDownloaded
                ? replaceRouteParams('DECK', { id: deck.id })
                : undefined
            }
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
