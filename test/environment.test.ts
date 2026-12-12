import { describe, expect, it } from 'vitest';
import {
  databaseTargets,
  validateEnvironment,
} from '../src/config/environment.js';
import { testEnvironment } from './helpers/environment.js';

describe('environment validation', () => {
  it.each(['development', 'test', 'production'] as const)(
    'accepts %s configuration',
    (mode) => {
      const target = databaseTargets[mode];
      const result = validateEnvironment({
        ...testEnvironment(),
        NODE_ENV: mode,
        DB_NAME: target.database,
        DB_USER: target.runtime,
      });
      expect(result.NODE_ENV).toBe(mode);
      expect(result.DB_POOL_MAX).toBe(2);
      expect(Object.isFrozen(result)).toBe(true);
    },
  );
  it.each([
    { NODE_ENV: 'invalid' },
    { DB_PASSWORD: '' },
    { DB_HOST: '' },
    { DB_PORT: '0' },
    { DB_POOL_MAX: '100' },
    { DB_NAME: 'takamiya' },
    { DB_USER: 'postgres' },
    { DB_SSL: 'anything' },
  ])('rejects invalid configuration without disclosing input', (patch) => {
    const input = { ...testEnvironment(), ...patch };
    expect(() => validateEnvironment(input)).toThrow(/Invalid/);
    try {
      validateEnvironment(input);
    } catch (error) {
      expect(String(error)).not.toContain('synthetic-test-only');
    }
  });
  it('requires a distinct migration role and password for CLI access', () => {
    expect(() => validateEnvironment(testEnvironment(), 'migration')).toThrow();
    const result = validateEnvironment(
      {
        ...testEnvironment(),
        MIGRATION_DB_USER: 'takamiya_migrator_test',
        MIGRATION_DB_PASSWORD: 'synthetic-migration-only',
      },
      'migration',
    );
    expect(result.DB_USER).toBe('takamiya_migrator_test');
  });
});
