import { afterEach, describe, expect, it, vi } from 'vitest';
import type { DataSource } from 'typeorm';
import {
  assertTestDatabase,
  requireTestEnvironment,
} from './helpers/test-database.js';
import { testEnvironment } from './helpers/environment.js';

describe('database test isolation guards', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('refuses a valid production configuration before opening a connection', () => {
    const input = {
      ...testEnvironment(),
      NODE_ENV: 'production',
      DB_NAME: 'takamiya',
      DB_USER: 'takamiya_app',
    };
    for (const [key, value] of Object.entries(input)) vi.stubEnv(key, value);
    expect(() => requireTestEnvironment()).toThrow('isolated test environment');
  });

  it('refuses an unexpected identity returned by the server', async () => {
    const source = {
      query: vi
        .fn()
        .mockResolvedValue([
          { database: 'takamiya', username: 'takamiya_app' },
        ]),
    };
    await expect(
      assertTestDatabase(source as unknown as DataSource),
    ).rejects.toThrow('unexpected database or role');
  });

  it('accepts only the expected server identity', async () => {
    const source = {
      query: vi
        .fn()
        .mockResolvedValue([
          { database: 'takamiya_test', username: 'takamiya_app_test' },
        ]),
    };
    await expect(
      assertTestDatabase(source as unknown as DataSource),
    ).resolves.toBeUndefined();
  });
});
