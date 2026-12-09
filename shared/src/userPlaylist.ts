import { Playlist } from './playlist.js';
import { User } from './user.js';

/** Table */
export type UserPlaylists = {
  user_id: User['id'];
  playlist_id: Playlist['id'];
};

/** User stored playlist in localStorage */
export type LocalPlaylists = Playlist[];
