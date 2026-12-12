import { describe, expect, it } from 'vitest';
import { DataSource } from 'typeorm';
import { bootstrap } from '../../src/bootstrap.js';
import {
  assertTestDatabase,
  requireTestEnvironment,
} from '../helpers/test-database.js';

describe('standalone application lifecycle with PostgreSQL', () => {
  it('starts, authenticates and releases the connection on shutdown', async () => {
    requireTestEnvironment();
    const app = await bootstrap();
    const source = app.get(DataSource);
    try {
      await assertTestDatabase(source);
      expect(source.isInitialized).toBe(true);
      expect('listen' in app).toBe(false);
    } finally {
      await app.close();
    }
    expect(source.isInitialized).toBe(false);
  });
});
