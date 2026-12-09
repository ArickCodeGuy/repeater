import { Playlist, PlaylistFullDto } from './playlist.js';
import { User } from './user.js';

/** Table */
export type UserPlaylists = {
  user_id: User['id'];
  playlist_id: Playlist['id'];
};

/** User stored playlist in localStorage (stats as an object, not a JSON string) */
export type LocalPlaylists = PlaylistFullDto[];
