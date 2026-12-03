import type { DeckFullDto } from '@repeater/shared';
import { useState } from 'react';
import { useServerDeckVersions } from '../../hooks/useServerDeckVersions';
import { readLocalDecks, saveLocalDeck } from '../../storage/localDecksStorage';
import { DeckCard } from '../DeckCard/DeckCard';
import '../ListCard/styles.scss';

/** Decks saved in localStorage (downloaded + local). Offers updates for outdated ones */
export function DeckList() {
  const [decks, setDecks] = useState(readLocalDecks);
  const serverVersions = useServerDeckVersions(decks);

  const onUpdated = (deck: DeckFullDto) => setDecks(saveLocalDeck(deck));

  if (!decks.length) {
    return <p className="ListCard-empty">No decks yet</p>;
  }

  return (
    <div className="DeckList ListCard-grid">
      {decks.map((deck) => (
        <DeckCard
          key={deck.id}
          deck={deck}
          serverVersion={serverVersions.get(deck.id)}
          onUpdated={onUpdated}
        />
      ))}
    </div>
  );
}
