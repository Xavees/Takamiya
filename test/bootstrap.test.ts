import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NestFactory } from '@nestjs/core';
import { MODULE_METADATA } from '@nestjs/common/constants.js';
import { bootstrap } from '../src/bootstrap.js';
import { AppModule } from '../src/app.module.js';
import { testEnvironment } from './helpers/environment.js';
import {
  FailingTestModule,
  FoundationTestModule,
  TestConsumer,
  TestResource,
} from './fixtures/foundation.module.js';

describe('fundação standalone', () => {
  beforeEach(() => {
    for (const [key, value] of Object.entries(testEnvironment()))
      vi.stubEnv(key, value);
    vi.spyOn(AppModule, 'register').mockReturnValue({
      module: FoundationTestModule,
    });
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it('inicializa e encerra o contexto Nest sem aplicação HTTP', async () => {
    const signalListeners = process.listeners('SIGTERM');
    const app = await bootstrap();
    try {
      expect(app).toBeDefined();
      expect('listen' in app).toBe(false);
      expect('getHttpServer' in app).toBe(false);
    } finally {
      await app.close();
    }
    expect(process.listeners('SIGTERM')).toEqual(signalListeners);
  });

  it('preserva decorators, metadados e injeção de classe por construtor', async () => {
    expect(Reflect.getMetadata('design:paramtypes', TestConsumer)).toEqual([
      TestResource,
    ]);
    expect(
      Reflect.getMetadata(MODULE_METADATA.PROVIDERS, FoundationTestModule),
    ).toEqual([TestResource, TestConsumer]);
    const app = await NestFactory.createApplicationContext(
      FoundationTestModule,
      {
        abortOnError: false,
        logger: false,
      },
    );
    try {
      expect(app.get(TestConsumer).resource).toBe(app.get(TestResource));
    } finally {
      await app.close();
    }
  });

  it('aguarda os hooks de encerramento e libera recursos reais de teste', async () => {
    const app = await NestFactory.createApplicationContext(
      FoundationTestModule,
      {
        abortOnError: false,
        logger: false,
      },
    );
    const resource = app.get(TestResource);
    try {
      expect(resource.events).toEqual(['init', 'bootstrap']);
      expect(resource.released).toBe(false);
    } finally {
      await app.close();
    }
    expect(resource.released).toBe(true);
    expect(resource.events).toEqual([
      'init',
      'bootstrap',
      'destroy',
      'beforeShutdown',
      'shutdown',
    ]);
  });

  it('propaga uma falha real de provider ao chamador sem logar sua mensagem', async () => {
    const createContext =
      NestFactory.createApplicationContext.bind(NestFactory);
    vi.spyOn(NestFactory, 'createApplicationContext').mockImplementation(
      (_module, options) => createContext(FailingTestModule, options),
    );
    const output = vi.spyOn(console, 'error').mockImplementation(() => {});
    await expect(bootstrap()).rejects.toThrow('SENSITIVE_TEST_SENTINEL');
    expect(output).not.toHaveBeenCalled();
  });
});
