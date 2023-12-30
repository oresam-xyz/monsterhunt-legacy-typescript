import { Container } from 'inversify';
import {
  accountModule,
  actionModule,
  authModule,
  characterModule,
  commandLogModule,
  cooldownModule,
  deferredOperationModule,
  driverModule,
  middlewareModule,
  pluginsModule,
  reminderModule,
  settlementModule,
} from './modules';
import { containerTokens } from './container-tokens';
import { ProblemDetailsMapper, INetwork, ServerNetwork } from '@infra';

const container = new Container({
  defaultScope: 'Singleton',
});

container.load(
  pluginsModule,
  authModule,
  driverModule,
  middlewareModule,
  actionModule,
  accountModule,
  deferredOperationModule,
  reminderModule,
  cooldownModule,
  commandLogModule,
  characterModule,
  settlementModule
);

// MAPPERS
container.bind(containerTokens.problemDetailsMapper).to(ProblemDetailsMapper);

// OTHER
container.bind<INetwork>(containerTokens.network).to(ServerNetwork);

export { container };
