import {
  DeckFullDto,
  DeckItem,
  GameDto,
  PlaylistFullDto,
} from '@repeater/shared';

export type GameState = {
  playlist: PlaylistFullDto;
  deck: DeckFullDto;
  /** PlaylistFullDto['items'][current_idx] */
  current_idx: number;
  answers: Map<DeckItem['id'], boolean>;
};

/** Played playlist as stored, with its deck. `online`: on the server, stats are saved there */
export type GameSource = GameDto & { online: boolean };

/** Saving stats of an online game: shown on the end card */
export type StatsSaveStatus = 'saving' | 'saved' | 'failed';
