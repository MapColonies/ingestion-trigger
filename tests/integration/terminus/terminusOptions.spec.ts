import type { Tracing } from '@map-colonies/tracing';
import { container } from 'tsyringe';
import { getApp } from '../../../src/app';
import { getTracing } from '../../../src/common/tracing';
import { initConfig } from '../../../src/common/config';
import { getTerminusOptions } from '../../../src/terminusOptions';
import { getTestContainerConfig, resetContainer } from '../info/helpers/containerConfig';

jest.mock('../../../src/common/tracing', () => ({ ...jest.requireActual<object>('../../../src/common/tracing'), getTracing: jest.fn() }));

describe('terminus options', function () {
  beforeAll(async function () {
    await initConfig(true);
    await getApp({ override: [...(await getTestContainerConfig())] });
  });

  afterAll(function () {
    resetContainer();
  });

  it('should register only the health check paths', function () {
    const options = getTerminusOptions(container);

    expect(Object.keys(options.healthChecks ?? {})).toEqual(['/liveness']);
  });

  it('should stop tracing when terminus calls onSignal', async function () {
    const stopTracing = jest.fn().mockResolvedValue(undefined);
    jest.mocked(getTracing).mockReturnValue({ stop: stopTracing } as unknown as Tracing);
    const options = getTerminusOptions(container);

    await options.onSignal?.();

    expect(stopTracing).toHaveBeenCalledTimes(1);
  });
});
