import { DeckFullDto, DeckItem, Playlist } from '@repeater/shared';

export type GameState = {
  playlist: Playlist;
  deck: DeckFullDto;
  /** Playlist['items'][current_idx] */
  current_idx: number;
  answers: Map<DeckItem['id'], boolean>;
};
