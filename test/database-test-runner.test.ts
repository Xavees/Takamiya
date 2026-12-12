import { execFile } from 'node:child_process';
import {
  copyFile,
  mkdir,
  mkdtemp,
  readFile,
  rm,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { promisify } from 'node:util';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const run = promisify(execFile);

describe('database test process isolation', () => {
  let root: string;
  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'takamiya-test-runner-'));
    await mkdir(join(root, 'scripts'));
    await mkdir(join(root, 'node_modules', 'vitest'), { recursive: true });
    await copyFile(
      new URL('../scripts/database-tests.mjs', import.meta.url),
      join(root, 'scripts', 'database-tests.mjs'),
    );
    await writeFile(
      join(root, 'node_modules', 'vitest', 'vitest.mjs'),
      `import {writeFile} from 'node:fs/promises'; await writeFile('selected-env.txt', [process.env.NODE_ENV, process.env.DB_NAME, process.env.DB_USER].join(','));`,
    );
  });
  afterEach(async () => {
    expect(dirname(resolve(root))).toBe(resolve(tmpdir()));
    expect(basename(root)).toMatch(/^takamiya-test-runner-/);
    await rm(root, { force: true, recursive: true });
  });
  it('selects the explicit test file instead of inherited development settings', async () => {
    await writeFile(
      join(root, '.env.test'),
      'NODE_ENV=test\nDB_HOST=db-test\nDB_NAME=takamiya_test\nDB_USER=takamiya_app_test\nDB_PASSWORD=synthetic-test-only\n',
    );
    await run(
      process.execPath,
      [join(root, 'scripts', 'database-tests.mjs'), 'integration'],
      {
        cwd: root,
        env: {
          ...process.env,
          NODE_ENV: 'development',
          DB_NAME: 'takamiya_dev',
          DB_USER: 'takamiya_app_dev',
        },
      },
    );
    expect(await readFile(join(root, 'selected-env.txt'), 'utf8')).toBe(
      'test,takamiya_test,takamiya_app_test',
    );
  });
  it('refuses production settings without launching the test process', async () => {
    await expect(
      run(
        process.execPath,
        [join(root, 'scripts', 'database-tests.mjs'), 'e2e'],
        {
          cwd: root,
          env: {
            ...process.env,
            NODE_ENV: 'production',
            DB_NAME: 'takamiya',
            DB_USER: 'takamiya_app',
          },
        },
      ),
    ).rejects.toMatchObject({ code: 1 });
    await expect(
      readFile(join(root, 'selected-env.txt')),
    ).rejects.toMatchObject({ code: 'ENOENT' });
  });
});
