import type { DeckFullDto } from './deck.js';
import type { PlaylistFullDto } from './playlist.js';

/** Response of `GET /api/v1/game/:playlist_id`: an online playlist with its deck */
export type GameDto = {
  playlist: PlaylistFullDto;
  deck: DeckFullDto;
};
