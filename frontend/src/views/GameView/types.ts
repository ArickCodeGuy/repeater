import { DeckFullDto, DeckItem, PlaylistDto } from '@repeater/shared';

export type GameState = {
  playlist: PlaylistDto;
  deck: DeckFullDto;
  /** PlaylistDto['items'][current_idx] */
  current_idx: number;
  answers: Map<DeckItem['id'], boolean>;
};
