import type { DeckFullDto } from '@repeater/shared';

export type DeckCardProps = {
  deck: DeckFullDto;
  /** Latest version on the server. `undefined` for local decks or while unknown */
  serverVersion?: number;
  /** Called with the downloaded deck after a successful update */
  onUpdated: (deck: DeckFullDto) => void;
};
