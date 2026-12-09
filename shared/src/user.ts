import { Deck, DeckDto } from './deck.js';
import { Playlist, PlaylistDto } from './playlist.js';

/** Table `User` */
export type User = {
  id: number;
  username: string;
  password: string;
};

/** User as returned by the API (no password) */
export type UserDto = Pick<User, 'id' | 'username'>;

export type AuthResponse = {
  token: string;
};

export type CredentialsTypeDto = {
  username: string;
  password: string;
};

export type UserInfoDto = {
  decks: DeckDto[];
  playlists: PlaylistDto[];
};
