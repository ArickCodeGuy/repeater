import { getSuccessBucket, type PlaylistFullDto } from '@repeater/shared';

/** Success-rate groups shown by `PlaylistStats`: 0–20%, 20–40% … 80–100% */
export const SUCCESS_BUCKETS = 5;

export type PlaylistStatsSummary = {
  plays: number;
  /** ms */
  totalTime: number;
  /** ms per finished game, `null` if never played */
  averageTime: number | null;
  /** Cards of `items` answered at least once */
  practiced: number;
  /** Cards in `items` */
  cards: number;
  /** All answers given to cards of `items` */
  answers: number;
  /** Correct answers in %, `null` if none given */
  successRate: number | null;
  /** Practiced cards per success group (`SUCCESS_BUCKETS` entries, worst first) */
  buckets: number[];
};

/** Numbers of `PlaylistStats`. Stats of cards no longer in `items` are left out */
export function getPlaylistStatsSummary(
  stats: PlaylistFullDto['stats'],
  items: number[],
): PlaylistStatsSummary {
  const inPlaylist = new Set(items);
  const practicedStats = stats.item_stats.filter(
    (stat) => inPlaylist.has(stat.id) && stat.total_count > 0,
  );
  const answers = practicedStats.reduce((sum, s) => sum + s.total_count, 0);
  const correct = practicedStats.reduce((sum, s) => sum + s.success_count, 0);
  const buckets = Array<number>(SUCCESS_BUCKETS).fill(0);
  practicedStats.forEach(
    (stat) => buckets[getSuccessBucket(stat, SUCCESS_BUCKETS)]++,
  );

  return {
    plays: stats.play_count,
    totalTime: stats.total_time,
    averageTime: stats.play_count ? stats.total_time / stats.play_count : null,
    practiced: practicedStats.length,
    cards: inPlaylist.size,
    answers,
    successRate: answers ? Math.round((correct / answers) * 100) : null,
    buckets,
  };
}
