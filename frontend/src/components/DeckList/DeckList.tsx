import { useState } from 'react';
import { readLocalDecks } from '../../storage/localDecksStorage';
import { DeckCard } from '../DeckCard/DeckCard';
import '../ListCard/styles.scss';

/** Decks saved in localStorage (downloaded + local) */
export function DeckList() {
  const [decks] = useState(readLocalDecks);

  if (!decks.length) {
    return <p className="ListCard-empty">No decks yet</p>;
  }

  return (
    <div className="DeckList ListCard-grid">
      {decks.map((deck) => (
        <DeckCard key={deck.id} deck={deck} />
      ))}
    </div>
  );
}
