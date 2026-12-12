import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['test/integration/**/*.test.ts'],
    maxWorkers: 1,
    fileParallelism: false,
    hookTimeout: 15000,
    testTimeout: 15000,
  },
});
