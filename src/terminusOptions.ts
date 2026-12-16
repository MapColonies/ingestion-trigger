import type { TerminusOptions } from '@godaddy/terminus';
import type { DependencyContainer } from 'tsyringe';

export const getTerminusOptions = (container: DependencyContainer): TerminusOptions => {
  const stubHealthCheck = async (): Promise<void> => Promise.resolve();

  return {
    healthChecks: { '/liveness': stubHealthCheck },
    onSignal: container.resolve('onSignal'),
  };
};
