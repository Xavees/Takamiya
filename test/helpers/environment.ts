export function testEnvironment(): NodeJS.ProcessEnv {
  return {
    NODE_ENV: 'test',
    DB_HOST: 'localhost',
    DB_NAME: 'takamiya_test',
    DB_USER: 'takamiya_app_test',
    DB_PASSWORD: 'synthetic-test-only',
    DB_PORT: '5432',
    DB_POOL_MAX: '2',
    DB_CONNECT_TIMEOUT_MS: '5000',
    DB_SSL: 'false',
  };
}
