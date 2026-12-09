import type { DeckDto } from '@repeater/shared';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { findLocalDeck } from '../../storage/localDecksStorage';
import { ListCard } from '../ListCard/ListCard';
import type { ListCardAction } from '../ListCard/types';
import '../ListCard/styles.scss';
import { useOnlineDeckActions } from './useOnlineDeckActions';

type OnlineDeckListProps = {
  decks: DeckDto[];
  /** Called after a deck is removed from the account */
  onChanged: () => void;
};

/**
 * Decks saved to the account. Downloaded ones open the deck page;
 * others have "Download", which stores the deck in this browser and opens it
 */
export function OnlineDeckList({ decks, onChanged }: OnlineDeckListProps) {
  const { busyId, download, remove } = useOnlineDeckActions(onChanged);

  if (!decks.length) {
    return <p className="ListCard-empty">No online decks yet</p>;
  }

  return (
    <div className="OnlineDeckList ListCard-grid">
      {decks.map((deck) => {
        const isDownloaded = findLocalDeck(deck.id) !== undefined;
        const busy = busyId === deck.id;
        const actions: ListCardAction[] = [
          {
            label: 'Remove from online decks',
            icon: 'trash',
            onClick: () => void remove(deck),
            disabled: busy,
          },
        ];
        if (!isDownloaded) {
          actions.unshift({
            label: 'Download',
            icon: 'cloud-arrow-down',
            onClick: () => void download(deck),
            disabled: busy,
          });
        }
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
    </div>
  );
}
