import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { validateEnvironment } from '../../config/environment.js';
import { createDatabaseOptions } from './database-options.js';

// CLI-only entry point. Merely importing it does not open a connection.
export default new DataSource(
  createDatabaseOptions(validateEnvironment(process.env, 'migration')),
);
