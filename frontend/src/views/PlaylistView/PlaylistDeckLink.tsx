import type { DeckFullDto } from '@repeater/shared';
import { Link } from 'react-router-dom';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { KSelect } from 'react-uikit';

type PlaylistDeckLinkProps = {
  deckId: number;
  /** The deck, if it is stored or fetched */
  deck: DeckFullDto | undefined;
};

/** "Deck: name (#id)", opens the deck page */
export function PlaylistDeckLink({ deckId, deck }: PlaylistDeckLinkProps) {
  return (
    <div className="deck-link">
      <p>
        {/* TODO: For local display local stored decks. For online fetch decks */}
        {/* Disabled if not creating new playlist */}
        <KSelect label="Deck" options={[]} />
      </p>
      <p>
        Deck:{' '}
        <Link to={replaceRouteParams('DECK', { id: deckId })} className="link">
          {deck ? deck.name : 'Not downloaded'} (#{deckId})
        </Link>
      </p>
    </div>
  );
}
