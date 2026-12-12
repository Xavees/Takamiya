import { describe, expect, it } from 'vitest';
import { validateEnvironment } from '../src/config/environment.js';
import { createDatabaseOptions } from '../src/infrastructure/database/database-options.js';
import { testEnvironment } from './helpers/environment.js';

describe('database safety options', () => {
  it('disables implicit changes and bounds the pool', () => {
    const options = createDatabaseOptions(
      validateEnvironment(testEnvironment()),
    );
    expect(options.synchronize).toBe(false);
    expect(options.dropSchema).toBe(false);
    expect(options.migrationsRun).toBe(false);
    expect(options.installExtensions).toBe(false);
    expect(options.poolSize).toBe(2);
    expect(options.entities).toEqual([]);
  });

  it('uses a portable compiled-JavaScript migration pattern without connecting', () => {
    const options = createDatabaseOptions(
      validateEnvironment(testEnvironment()),
    );
    expect(options.migrations).toHaveLength(1);
    const [pattern] = options.migrations as string[];
    expect(pattern).toMatch(/\/migrations\/\*\.js$/);
    expect(pattern).not.toContain('\\');
  });
});
