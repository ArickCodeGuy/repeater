import { PlaylistItemProps } from './types';

export function PlaylistItem(props: PlaylistItemProps) {
  return (
    <div className="PlaylistItem">
      <div className="name">{props.name}</div>
      <div className="description">{props.description}</div>
    </div>
  );
}
