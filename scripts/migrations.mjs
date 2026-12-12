import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const [action, name, ...rest] = process.argv.slice(2);
const allowed = ['show', 'run', 'revert', 'create', 'generate'];
if (
  !allowed.includes(action) ||
  rest.length ||
  ((action === 'create' || action === 'generate') &&
    !/^[A-Za-z][A-Za-z0-9]{0,63}$/.test(name ?? '')) ||
  (!['create', 'generate'].includes(action) && name !== undefined)
) {
  console.error(
    'Invalid migration command. Use show, run, revert, create NAME or generate NAME.',
  );
  process.exitCode = 1;
} else {
  try {
    if (action !== 'create') {
      const { validateEnvironment } =
        await import('../dist/config/environment.js');
      validateEnvironment(process.env, 'migration');
    }
    const args = [
      join(root, 'node_modules/typeorm/cli.js'),
      `migration:${action}`,
    ];
    if (name)
      args.push(join(root, 'src/infrastructure/database/migrations', name));
    if (action !== 'create')
      args.push(
        '-d',
        join(root, 'dist/infrastructure/database/data-source.js'),
      );
    // Capture CLI output: driver errors and generated SQL can contain sensitive data.
    const result = spawnSync(process.execPath, args, {
      cwd: root,
      env: process.env,
      encoding: 'utf8',
    });
    if (result.status !== 0 || result.error)
      throw new Error('Migration command failed.');
    if (action === 'show') {
      const entries = result.stdout
        .split(/\r?\n/)
        .filter((line) => /^\s*\[[ X]\]\s+[A-Za-z0-9_]+\s*$/.test(line));
      console.log(
        entries.length ? entries.join('\n') : 'No migration entries reported.',
      );
    }
    console.log('Migration command completed.');
  } catch {
    console.error(
      'Migration command failed. Check configuration, privileges and database availability.',
    );
    process.exitCode = 1;
  }
}
