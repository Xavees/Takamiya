import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { bootstrap } = vi.hoisted(() => ({ bootstrap: vi.fn() }));
vi.mock('../src/bootstrap.js', () => ({ bootstrap }));

describe('ponto de entrada', () => {
  const originalExitCode = process.exitCode;

  beforeEach(() => {
    vi.resetModules();
    bootstrap.mockReset();
    process.exitCode = 0;
  });

  afterEach(() => {
    process.exitCode = originalExitCode;
    vi.restoreAllMocks();
  });

  it('inicializa sem marcar falha quando o bootstrap resolve', async () => {
    bootstrap.mockResolvedValue({});
    await import('../src/main.js');
    expect(bootstrap).toHaveBeenCalledOnce();
    expect(process.exitCode).toBe(0);
  });

  it('marca saída não zero e não expõe erro, stack ou configuração', async () => {
    bootstrap.mockRejectedValue(new Error('SENSITIVE_TEST_SENTINEL'));
    const output = vi.spyOn(console, 'error').mockImplementation(() => {});
    await import('../src/main.js');
    expect(process.exitCode).toBe(1);
    expect(output).toHaveBeenCalledExactlyOnceWith('Takamiya failed to start.');
  });
});
