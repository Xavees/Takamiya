import { Module } from '@nestjs/common';
import type { DynamicModule } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import type { EnvironmentConfig } from '../../config/environment.js';
import { createDatabaseOptions } from './database-options.js';

@Module({})
export class DatabaseModule {
  static register(config: EnvironmentConfig): DynamicModule {
    return {
      module: DatabaseModule,
      imports: [
        TypeOrmModule.forRoot({
          ...createDatabaseOptions(config),
          retryAttempts: 1,
          toRetry: () => false,
        }),
      ],
    };
  }
}
