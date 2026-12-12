import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { DataSource } from 'typeorm';
import { createDatabaseOptions } from '../../src/infrastructure/database/database-options.js';
import {
  assertTestDatabase,
  requireTestEnvironment,
} from '../helpers/test-database.js';

describe('isolated PostgreSQL integration', () => {
  let source: DataSource | undefined;
  beforeAll(async () => {
    source = new DataSource(createDatabaseOptions(requireTestEnvironment()));
    await source.initialize();
    await assertTestDatabase(source);
  });
  afterAll(async () => {
    if (source?.isInitialized) await source.destroy();
  });
  it('authenticates using the test role and executes a read-only query', async () => {
    expect(await source!.query('SELECT 1 AS value')).toEqual([{ value: 1 }]);
  });
  it('does not grant administrative or schema-creation privileges', async () => {
    const [role] = await source!
      .query(`SELECT rolsuper, rolcreatedb, rolcreaterole,
      has_schema_privilege(current_user, 'app', 'CREATE') AS can_create
      FROM pg_roles WHERE rolname = current_user`);
    expect(role).toEqual({
      rolsuper: false,
      rolcreatedb: false,
      rolcreaterole: false,
      can_create: false,
    });
  });
});
