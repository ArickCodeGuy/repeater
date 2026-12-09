import {
  DeckItemContentString,
  type DeckFullDto,
  type LocalDecks,
} from '@repeater/shared';

/** Serialized `DeckItemContentString`, as stored in `DeckItem['question' | 'answer']` */
const str = (text: string): string =>
  new DeckItemContentString(text).toString();

/** Deck with items made from `[question, answer]` pairs. Item ids: `firstItemId`, `firstItemId + 1`, ... */
const createDeck = (
  id: number,
  name: string,
  description: string,
  firstItemId: number,
  pairs: [string, string][],
): DeckFullDto => ({
  id,
  name,
  description,
  is_public: false,
  user_id: null,
  items: pairs.map(([question, answer], i) => ({
    id: firstItemId + i,
    question: str(question),
    answer: str(answer),
  })),
});

export const capitalsDeckMock = createDeck(
  -2,
  'Capitals',
  'Capitals of the world',
  101,
  [
    ['France', 'Paris'],
    ['Japan', 'Tokyo'],
    ['Italy', 'Rome'],
    ['Germany', 'Berlin'],
    ['Spain', 'Madrid'],
    ['Canada', 'Ottawa'],
    ['Australia', 'Canberra'],
    ['Brazil', 'Brasília'],
    ['Egypt', 'Cairo'],
    ['Turkey', 'Ankara'],
    ['Kazakhstan', 'Astana'],
    ['New Zealand', 'Wellington'],
  ],
);

export const wordsDeckMock = createDeck(
  -3,
  'English words',
  'English → Russian',
  201,
  [
    ['apple', 'яблоко'],
    ['house', 'дом'],
    ['water', 'вода'],
    ['friend', 'друг'],
    ['book', 'книга'],
    ['to remember', 'помнить'],
    ['Line breaks\nare kept', 'Переносы строк\nсохраняются'],
  ],
);

/** Mock of `LocalDecks` (downloaded + local decks) */
export const localDecksMock: LocalDecks = [capitalsDeckMock, wordsDeckMock];
