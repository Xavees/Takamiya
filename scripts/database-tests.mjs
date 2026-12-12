import { readFile } from 'node:fs/promises';
import { parseEnv } from 'node:util';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const [suite, ...extra] = process.argv.slice(2);
const keys = [
  'NODE_ENV',
  'DB_HOST',
  'DB_PORT',
  'DB_NAME',
  'DB_USER',
  'DB_PASSWORD',
  'DB_POOL_MAX',
  'DB_CONNECT_TIMEOUT_MS',
  'DB_SSL',
];

try {
  if (!['integration', 'e2e'].includes(suite) || extra.length)
    throw new Error('Invalid test suite.');
  let fileEnvironment = {};
  let hasTestFile = false;
  try {
    fileEnvironment = parseEnv(await readFile(join(root, '.env.test'), 'utf8'));
    hasTestFile = true;
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
  }
  // Only the explicit test settings override inherited development variables.
  // The parent environment is never modified; arbitrary NODE_OPTIONS cannot come from this file.
  const environment = { ...process.env };
  for (const key of keys) {
    if (hasTestFile) delete environment[key];
    if (Object.hasOwn(fileEnvironment, key))
      environment[key] = fileEnvironment[key];
  }
  if (
    environment.NODE_ENV !== 'test' ||
    environment.DB_NAME !== 'takamiya_test' ||
    environment.DB_USER !== 'takamiya_app_test'
  ) {
    throw new Error('Unsafe test environment.');
  }
  const result = spawnSync(
    process.execPath,
    [
      join(root, 'node_modules/vitest/vitest.mjs'),
      'run',
      '--config',
      join(root, `vitest.${suite}.config.ts`),
    ],
    { cwd: root, env: environment, stdio: 'inherit' },
  );
  process.exitCode = result.status ?? 1;
} catch {
  console.error(
    'Database tests require an explicit isolated test configuration.',
  );
  process.exitCode = 1;
}
