import type { DeckFullDto } from '@repeater/shared';
import { Link } from 'react-router-dom';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { LocalDeckSelect, OnlineDeckSelect } from './PlaylistDeckSelect';
import { CSSProperties } from 'react';

type PlaylistDeckLinkProps = {
  deckId: number;
  /** The deck, if it is stored or fetched */
  deck: DeckFullDto | undefined;
  /** New playlist: the deck can still be changed */
  isCreate: boolean;
  /** Online playlist: the select lists the account's decks */
  online: boolean;
  /** Another deck was picked (only possible for a new playlist) */
  onDeckChange: (deckId: number) => void;
};

/** "Deck" select (only enabled for a new playlist) and "Deck: name", opening the deck page */
export function PlaylistDeckLink({
  deckId,
  deck,
  isCreate,
  online,
  onDeckChange,
}: PlaylistDeckLinkProps) {
  const DeckSelect = online ? OnlineDeckSelect : LocalDeckSelect;
  return (
    <div className="krow" style={{ '--column-gap': '10px' } as CSSProperties}>
      <div className="kcol-12">
        <DeckSelect
          deck={{ id: deckId, name: deck?.name ?? `Deck #${deckId}` }}
          disabled={!isCreate}
          onChange={onDeckChange}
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
