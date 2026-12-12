import { execFile } from 'node:child_process';
import {
  copyFile,
  mkdir,
  mkdtemp,
  readFile,
  rm,
  symlink,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { promisify } from 'node:util';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const run = promisify(execFile);

describe('limpeza portátil do build', () => {
  let temporaryRoot: string;
  let project: string;
  let script: string;

  beforeEach(async () => {
    temporaryRoot = await mkdtemp(join(tmpdir(), 'takamiya-clean-'));
    project = join(temporaryRoot, 'project');
    await mkdir(join(project, 'scripts'), { recursive: true });
    script = join(project, 'scripts', 'clean-dist.mjs');
    await copyFile(
      new URL('../scripts/clean-dist.mjs', import.meta.url),
      script,
    );
  });

  afterEach(async () => {
    // Confirma o destino temporário antes de qualquer remoção recursiva.
    expect(dirname(resolve(temporaryRoot))).toBe(resolve(tmpdir()));
    expect(basename(temporaryRoot)).toMatch(/^takamiya-clean-/);
    await rm(temporaryRoot, { recursive: true, force: true });
  });

  it('remove somente dist do projeto mesmo com outro cwd', async () => {
    await mkdir(join(project, 'dist', 'old'), { recursive: true });
    await writeFile(join(project, 'dist', 'old', 'stale.js'), 'old');
    await writeFile(join(project, 'keep.txt'), 'keep');
    await mkdir(join(temporaryRoot, 'dist'));
    await writeFile(join(temporaryRoot, 'dist', 'keep.txt'), 'outside');
    await run(process.execPath, [script], { cwd: temporaryRoot });
    await expect(
      readFile(join(project, 'dist', 'old', 'stale.js')),
    ).rejects.toMatchObject({
      code: 'ENOENT',
    });
    expect(await readFile(join(project, 'keep.txt'), 'utf8')).toBe('keep');
    expect(
      await readFile(join(temporaryRoot, 'dist', 'keep.txt'), 'utf8'),
    ).toBe('outside');
  });

  it('aceita dist ausente sem erro', async () => {
    await expect(
      run(process.execPath, [script], { cwd: temporaryRoot }),
    ).resolves.toBeDefined();
  });

  it('recusa dist como symlink/junction sem tocar no destino', async ({
    skip,
  }) => {
    const protectedDirectory = join(temporaryRoot, 'protected');
    await mkdir(protectedDirectory);
    await writeFile(join(protectedDirectory, 'keep.txt'), 'protected');
    try {
      await symlink(protectedDirectory, join(project, 'dist'), 'junction');
    } catch (error) {
      if (
        process.platform === 'win32' &&
        (error as NodeJS.ErrnoException).code === 'EPERM'
      ) {
        skip(
          true,
          'Sandbox Windows não permite criar junctions; validar no Linux.',
        );
        return;
      }
      throw error;
    }
    await expect(
      run(process.execPath, [script], { cwd: temporaryRoot }),
    ).rejects.toMatchObject({
      code: 1,
    });
    expect(await readFile(join(protectedDirectory, 'keep.txt'), 'utf8')).toBe(
      'protected',
    );
  });

  it('recusa dist como arquivo comum sem removê-lo', async () => {
    await writeFile(join(project, 'dist'), 'keep');
    await expect(
      run(process.execPath, [script], { cwd: temporaryRoot }),
    ).rejects.toMatchObject({
      code: 1,
    });
    expect(await readFile(join(project, 'dist'), 'utf8')).toBe('keep');
  });
});
