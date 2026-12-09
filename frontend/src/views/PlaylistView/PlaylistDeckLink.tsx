import type { DeckFullDto } from '@repeater/shared';
import { Link } from 'react-router-dom';
import { replaceRouteParams } from '../../router/replaceRouteParams';

type PlaylistDeckLinkProps = {
  deckId: number;
  /** The deck, if it is stored or fetched */
  deck: DeckFullDto | undefined;
};

/** "Deck: name (#id)", opens the deck page */
export function PlaylistDeckLink({ deckId, deck }: PlaylistDeckLinkProps) {
  return (
    <div className="deck-link">
      Deck:{' '}
      <Link to={replaceRouteParams('DECK', { id: deckId })} className="link">
        {deck ? deck.name : 'Not downloaded'} (#{deckId})
      </Link>
    </div>
  );
}
