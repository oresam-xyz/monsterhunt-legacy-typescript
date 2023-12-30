import {
  ICommandLogMapper,
  ICommandLogRepo,
  ICreateCommandLogUseCase,
  CreateCommandLogUseCase,
} from '@cmd';
import { MongoCommandLogMapper, MongoCommandLogRepo } from '@infra';
import { ContainerModule, interfaces } from 'inversify';
import { commandLogTokens } from '../tokens';

export const commandLogModule = new ContainerModule((bind: interfaces.Bind) => {
  bind<ICommandLogMapper>(commandLogTokens.mongoCommandLogMapper).to(
    MongoCommandLogMapper
  );

  bind<ICommandLogRepo>(commandLogTokens.mongoCommandLogRepo).to(
    MongoCommandLogRepo
  );

  bind<ICreateCommandLogUseCase>(commandLogTokens.createCommandLogUseCase).to(
    CreateCommandLogUseCase
  );
});
