import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** `KEY=value` lines of `backend/.env` (none if it is missing). Comments and blank lines skipped */
export function readEnvFile(dir = process.cwd()): Record<string, string> {
  const path = join(dir, '.env');
  if (!existsSync(path)) return {};
  const env: Record<string, string> = {};
  for (const line of readFileSync(path, 'utf8').split(/\r?\n/)) {
    const match = /^\s*([\w.-]+)\s*=\s*(.*?)\s*$/.exec(line);
    if (!match || line.trimStart().startsWith('#')) continue;
    env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, '$2');
  }
  return env;
}
