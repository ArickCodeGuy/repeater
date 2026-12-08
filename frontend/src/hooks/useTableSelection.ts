import type { KTableBodyItem } from 'figmaclone-uikit';
import { useState } from 'react';

/**
 * Controlled `KTable` selection. Rows whose key is not in `keys`
 * (removed from the table) are dropped; `clear` unchecks everything
 */
export function useTableSelection<K extends string>(keys: string[]) {
  const [rows, setRows] = useState<KTableBodyItem<K>[]>([]);
  const present = new Set(keys);

  return {
    selectedRows: rows.filter((row) => present.has(String(row.key))),
    onSelectedRowsChange: setRows,
    clear: () => setRows([]),
  };
}
