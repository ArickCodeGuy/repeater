import type { DeckItem, PlaylistFullDto } from '@repeater/shared';

/**
 * `stats` after a game: each answered card is shown once more, and succeeded if `true`;
 * its last play is this answer.
 * Other fields are kept (see `addGameToStats`)
 */
export function addAnswersToStats(
  stats: PlaylistFullDto['stats'],
  answers: Map<DeckItem['id'], boolean>,
): PlaylistFullDto['stats'] {
  const byId = new Map(stats.item_stats.map((stat) => [stat.id, stat]));
  answers.forEach((correct, id) => {
    const stat = byId.get(id) ?? { id, total_count: 0, success_count: 0 };
    byId.set(id, {
      id,
      total_count: stat.total_count + 1,
      success_count: stat.success_count + (correct ? 1 : 0),
      last_play_is_success: correct,
    });
  });
  return { ...stats, item_stats: [...byId.values()] };
}
