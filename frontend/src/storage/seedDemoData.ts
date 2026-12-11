import type { DeckFullDto, PlaylistFullDto } from '@repeater/shared';
import { capitalsDeckMock } from '../mocks/localDecks';
import { createEmptyStats } from '../utils/createEmptyStats';
import { readStorage } from '../utils/readStorage';
import { writeStorage } from '../utils/writeStorage';
import { readLocalDecks, writeLocalDecks } from './localDecksStorage';
import { readPlaylists, writePlaylists } from './playlistsStorage';

/** Set once the demo was offered: a deleted demo doesn't come back */
const DEMO_SEEDED_KEY = 'repeater:demoSeeded';

const DEMO_DECK: DeckFullDto = {
  ...capitalsDeckMock,
  id: -2,
  description: 'Demo deck: edit it, play it, or delete it',
};

const DEMO_PLAYLIST: PlaylistFullDto = {
  id: 1,
  name: 'Capitals',
  description: 'Demo playlist with every card of the demo deck',
  deck_id: DEMO_DECK.id,
  items: DEMO_DECK.items.map((item) => item.id),
  deleted_items: [],
  stats: createEmptyStats(),
};

/**
 * On the first visit in this browser, stores a demo deck and a playlist of it, so the offline
 * page isn't empty. Only if nothing is stored yet; never again after that (any environment)
 */
export function seedDemoData(): void {
  if (readStorage(DEMO_SEEDED_KEY, false, (v) => v === true)) return;
  if (readLocalDecks().length === 0 && readPlaylists().length === 0) {
    writeLocalDecks([DEMO_DECK]);
    writePlaylists([DEMO_PLAYLIST]);
  }
  writeStorage(DEMO_SEEDED_KEY, true);
}
