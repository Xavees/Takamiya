import 'reflect-metadata';
import { once } from 'node:events';
import { MessageChannel } from 'node:worker_threads';
import { Injectable, Module } from '@nestjs/common';
import type {
  BeforeApplicationShutdown,
  OnApplicationBootstrap,
  OnApplicationShutdown,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';

// Providers exclusivos dos testes: nenhuma integração ou regra de negócio.
@Injectable()
export class TestResource
  implements
    OnModuleInit,
    OnApplicationBootstrap,
    OnModuleDestroy,
    BeforeApplicationShutdown,
    OnApplicationShutdown
{
  readonly channel = new MessageChannel();
  readonly events: string[] = [];
  released = false;

  onModuleInit(): void {
    this.events.push('init');
  }

  onApplicationBootstrap(): void {
    this.events.push('bootstrap');
  }

  async onModuleDestroy(): Promise<void> {
    const closed = [
      once(this.channel.port1, 'close'),
      once(this.channel.port2, 'close'),
    ];
    this.channel.port1.close();
    this.channel.port2.close();
    await Promise.all(closed);
    this.released = true;
    this.events.push('destroy');
  }

  beforeApplicationShutdown(): void {
    this.events.push('beforeShutdown');
  }

  onApplicationShutdown(): void {
    this.events.push('shutdown');
  }
}

@Injectable()
export class TestConsumer {
  constructor(readonly resource: TestResource) {}
}

@Module({ providers: [TestResource, TestConsumer] })
export class FoundationTestModule {}

@Module({
  providers: [
    {
      provide: 'TEST_FAILURE',
      useFactory: async () => {
        throw new Error('SENSITIVE_TEST_SENTINEL');
      },
    },
  ],
})
export class FailingTestModule {}
