import { z } from 'zod';

const environmentSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  DB_HOST: z.string().trim().min(1),
  DB_PORT: z.coerce.number().int().min(1).max(65535).default(5432),
  DB_NAME: z.string().min(1),
  DB_USER: z.string().min(1),
  DB_PASSWORD: z.string().min(1),
  DB_POOL_MAX: z.coerce.number().int().min(1).max(5).default(2),
  DB_CONNECT_TIMEOUT_MS: z.coerce
    .number()
    .int()
    .min(1000)
    .max(30000)
    .default(5000),
  DB_SSL: z.enum(['true', 'false']).default('false'),
});

export type EnvironmentConfig = Readonly<z.infer<typeof environmentSchema>>;
export const ENVIRONMENT = Symbol('ENVIRONMENT');

export const databaseTargets = {
  development: {
    database: 'takamiya_dev',
    runtime: 'takamiya_app_dev',
    migration: 'takamiya_migrator_dev',
  },
  test: {
    database: 'takamiya_test',
    runtime: 'takamiya_app_test',
    migration: 'takamiya_migrator_test',
  },
  production: {
    database: 'takamiya',
    runtime: 'takamiya_app',
    migration: 'takamiya_migrator',
  },
} as const;

export function validateEnvironment(
  input: NodeJS.ProcessEnv,
  purpose: 'runtime' | 'migration' = 'runtime',
): EnvironmentConfig {
  const candidate =
    purpose === 'migration'
      ? {
          ...input,
          DB_USER: input.MIGRATION_DB_USER,
          DB_PASSWORD: input.MIGRATION_DB_PASSWORD,
        }
      : input;
  const result = environmentSchema.safeParse(candidate);
  // Never expose Zod's input, the original error or connection credentials.
  if (!result.success) throw new Error('Invalid application configuration.');
  const target = databaseTargets[result.data.NODE_ENV];
  if (
    result.data.DB_NAME !== target.database ||
    result.data.DB_USER !== target[purpose]
  ) {
    throw new Error('Invalid database environment or access role.');
  }
  return Object.freeze(result.data);
}
