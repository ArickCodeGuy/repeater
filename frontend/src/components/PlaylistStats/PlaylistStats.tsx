import { formatDuration } from '../../utils/formatDuration';
import {
  getPlaylistStatsSummary,
  SUCCESS_BUCKETS,
} from '../../utils/getPlaylistStatsSummary';
import './styles.scss';
import type { PlaylistStatsProps } from './types';

const bucketLabel = (i: number) =>
  `${(i * 100) / SUCCESS_BUCKETS}–${((i + 1) * 100) / SUCCESS_BUCKETS}%`;

/** Practice stats of a playlist: plays, time, answers, and cards by success rate */
export function PlaylistStats({ stats, items }: PlaylistStatsProps) {
  const s = getPlaylistStatsSummary(stats, items);
  const notPracticed = s.cards - s.practiced;
  const tiles: [string, string][] = [
    ['Plays', String(s.plays)],
    ['Total time', formatDuration(s.totalTime)],
    [
      'Average game',
      s.averageTime === null ? '—' : formatDuration(s.averageTime),
    ],
    ['Cards practiced', `${s.practiced} of ${s.cards}`],
    ['Answers', String(s.answers)],
    ['Success rate', s.successRate === null ? '—' : `${s.successRate}%`],
  ];
  const groups = [
    ...s.buckets.map((count, i) => ({
      key: `b${i}`,
      label: bucketLabel(i),
      count,
    })),
    { key: 'none', label: 'Not practiced', count: notPracticed },
  ];

  return (
    <div className="PlaylistStats">
      <dl className="tiles">
        {tiles.map(([label, value]) => (
          <div className="tile" key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {s.cards > 0 && (
        <div className="distribution">
          <div className="bar" role="img" aria-label="Cards by success rate">
            {groups
              .filter((g) => g.count > 0)
              .map((g) => (
                <span
                  key={g.key}
                  className={`segment ${g.key}`}
                  style={{ flexGrow: g.count }}
                  title={`${g.label}: ${g.count}`}
                />
              ))}
          </div>
          <ul className="legend">
            {groups.map((g) => (
              <li key={g.key} className={g.count ? '' : 'empty'}>
                <span className={`swatch ${g.key}`} />
                {g.label}: {g.count}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
