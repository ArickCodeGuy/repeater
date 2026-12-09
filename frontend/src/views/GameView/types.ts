import { DeckFullDto, DeckItem, PlaylistFullDto } from '@repeater/shared';

export type GameState = {
  playlist: PlaylistFullDto;
  deck: DeckFullDto;
  /** PlaylistFullDto['items'][current_idx] */
  current_idx: number;
  answers: Map<DeckItem['id'], boolean>;
};
