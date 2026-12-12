import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import type { INestApplicationContext } from '@nestjs/common';
import { AppModule } from './app.module.js';
import { validateEnvironment } from './config/environment.js';

export async function bootstrap(): Promise<INestApplicationContext> {
  const config = validateEnvironment(process.env);
  const app = await NestFactory.createApplicationContext(
    AppModule.register(config),
    {
      abortOnError: false,
      // Provider errors may contain secrets. The entry point logs only a fixed message.
      logger: false,
    },
  );
  app.enableShutdownHooks();
  return app;
}
