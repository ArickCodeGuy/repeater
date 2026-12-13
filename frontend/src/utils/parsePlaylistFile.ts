import type { PlaylistFullDto } from '@repeater/shared';
import { createEmptyStats } from './createEmptyStats';
import { withItemStatDefaults } from './withItemStatDefaults';
import { NEW_ID } from './newId';

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

const isIdList = (v: unknown): v is number[] =>
  Array.isArray(v) && v.every((id) => Number.isInteger(id));

/** Stats of the file, or empty ones if missing or malformed (they are optional) */
function parseStats(v: unknown): PlaylistFullDto['stats'] {
  if (!isObject(v) || !Array.isArray(v.item_stats)) return createEmptyStats();
  const count = (n: unknown) =>
    typeof n === 'number' && Number.isInteger(n) && n >= 0 ? n : 0;
  return {
    item_stats: v.item_stats.filter(isObject).flatMap((s) =>
      Number.isInteger(s.id)
        ? [
            withItemStatDefaults({
              id: s.id as number,
              total_count: count(s.total_count),
              success_count: count(s.success_count),
              last_play_is_success:
                typeof s.last_play_is_success === 'boolean'
                  ? s.last_play_is_success
                  : undefined,
            }),
          ]
        : [],
    ),
    total_time: count(v.total_time),
    play_count: count(v.play_count),
  };
}

/**
 * Playlist from a file written by "Download as JSON" (`PlaylistFullDto`), as a new unsaved
 * playlist: its id is dropped. Throws with a readable message if the file doesn't fit
 */
export function parsePlaylistFile(text: string): PlaylistFullDto {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('The file is not valid JSON');
  }
  if (!isObject(data)) throw new Error('The file is not a playlist');
  const { name, description, deck_id, items, deleted_items } = data;
  if (typeof name !== 'string' || !name.trim()) {
    throw new Error('"name" must be a non-empty string');
  }
  if (!Number.isInteger(deck_id)) throw new Error('"deck_id" must be a number');
  if (!isIdList(items)) throw new Error('"items" must be a list of card ids');
  return {
    id: NEW_ID,
    name,
    description: typeof description === 'string' ? description : '',
    deck_id: deck_id as number,
    items,
    deleted_items: isIdList(deleted_items) ? deleted_items : [],
    stats: parseStats(data.stats),
  };
}
