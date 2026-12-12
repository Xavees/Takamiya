import type { DataSource } from 'typeorm';
import { validateEnvironment } from '../../src/config/environment.js';

export function requireTestEnvironment() {
  const config = validateEnvironment(process.env);
  if (
    config.NODE_ENV !== 'test' ||
    config.DB_NAME !== 'takamiya_test' ||
    config.DB_USER !== 'takamiya_app_test'
  ) {
    throw new Error('Database tests require the isolated test environment.');
  }
  return config;
}

export async function assertTestDatabase(source: DataSource): Promise<void> {
  const rows: Array<{ database: string; username: string }> =
    await source.query(
      'SELECT current_database() AS database, current_user AS username',
    );
  if (
    rows[0]?.database !== 'takamiya_test' ||
    rows[0]?.username !== 'takamiya_app_test'
  ) {
    throw new Error('Database tests refused an unexpected database or role.');
  }
}
