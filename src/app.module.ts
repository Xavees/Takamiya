import { Module } from '@nestjs/common';
import type { DynamicModule } from '@nestjs/common';
import { ENVIRONMENT } from './config/environment.js';
import type { EnvironmentConfig } from './config/environment.js';
import { DatabaseModule } from './infrastructure/database/database.module.js';

@Module({})
export class AppModule {
  static register(config: EnvironmentConfig): DynamicModule {
    return {
      module: AppModule,
      imports: [DatabaseModule.register(config)],
      providers: [{ provide: ENVIRONMENT, useValue: config }],
      exports: [ENVIRONMENT],
    };
  }
}
