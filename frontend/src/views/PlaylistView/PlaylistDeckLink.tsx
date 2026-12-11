import type { DeckFullDto } from '@repeater/shared';
import { Link } from 'react-router-dom';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { LocalDeckSelect, OnlineDeckSelect } from './PlaylistDeckSelect';

type PlaylistDeckLinkProps = {
  deckId: number;
  /** The deck, if it is stored or fetched */
  deck: DeckFullDto | undefined;
  /** New playlist: the deck can still be changed */
  isCreate: boolean;
  /** Online playlist: the select lists the account's decks */
  online: boolean;
};

/** "Deck" select (only enabled for a new playlist) and "Deck: name", opening the deck page */
export function PlaylistDeckLink({
  deckId,
  deck,
  isCreate,
  online,
}: PlaylistDeckLinkProps) {
  const DeckSelect = online ? OnlineDeckSelect : LocalDeckSelect;
  return (
    <div className="krow">
      <div className="kcol-12">
        <DeckSelect
          deck={{ id: deckId, name: deck?.name ?? `Deck #${deckId}` }}
          disabled={!isCreate}
        />
      </div>
      <div className="kcol-12">
        Deck:{' '}
        <Link to={replaceRouteParams('DECK', { id: deckId })} className="link">
          {deck ? deck.name : 'Not in this browser'}
        </Link>
      </div>
    </div>
  );
}
