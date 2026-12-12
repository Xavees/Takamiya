import { bootstrap } from './bootstrap.js';

try {
  await bootstrap();
} catch {
  console.error('Takamiya failed to start.');
  process.exitCode = 1;
}
