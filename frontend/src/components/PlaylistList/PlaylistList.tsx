import { useStoredPlaylists } from '../../hooks/useStoredPlaylists';
import { PlaylistCard } from '../PlaylistCard/PlaylistCard';
import '../ListCard/styles.scss';

/** Playlists saved in localStorage */
export function PlaylistList() {
  const playlists = useStoredPlaylists();

  if (!playlists.length) {
    return <p className="ListCard-empty">No playlists yet</p>;
  }

  return (
    <div className="PlaylistList ListCard-grid">
      {playlists.map((playlist) => (
        <PlaylistCard key={playlist.id} playlist={playlist} />
      ))}
    </div>
  );
}
