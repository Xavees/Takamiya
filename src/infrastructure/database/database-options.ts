import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import type { DataSourceOptions } from 'typeorm';
import type { EnvironmentConfig } from '../../config/environment.js';

export function createDatabaseOptions(
  config: EnvironmentConfig,
): Extract<DataSourceOptions, { type: 'postgres' }> {
  return {
    type: 'postgres',
    host: config.DB_HOST,
    port: config.DB_PORT,
    database: config.DB_NAME,
    username: config.DB_USER,
    password: config.DB_PASSWORD,
    schema: 'app',
    ssl: config.DB_SSL === 'true' ? { rejectUnauthorized: true } : false,
    poolSize: config.DB_POOL_MAX,
    connectTimeoutMS: config.DB_CONNECT_TIMEOUT_MS,
    extra: { idleTimeoutMillis: 10000 },
    applicationName: `takamiya-${config.NODE_ENV}`,
    entities: [],
    migrations: [
      join(
        fileURLToPath(new URL('./migrations/', import.meta.url)),
        '*.js',
      ).replaceAll('\\', '/'),
    ],
    migrationsTableName: 'typeorm_migrations',
    synchronize: false,
    dropSchema: false,
    migrationsRun: false,
    installExtensions: false,
    logging: false,
  };
}
