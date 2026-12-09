import type { PlaylistFullDto } from '@repeater/shared';

export type PlaylistStatsProps = {
  stats: PlaylistFullDto['stats'];
  /** Cards in the playlist: stats of other cards are not counted */
  items: number[];
};
