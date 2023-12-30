import {
  IActionMapper,
  IActionRepo,
  ICreateActionUseCase,
  CreateActionUseCase,
  IActionTypeMapper,
  IActionTypeRepo,
  IGetActionTypeUseCase,
  GetActionTypeUseCase,
} from '@action';
import {
  MongoActionMapper,
  MongoActionRepo,
  MongoActionTypeMapper,
  MongoActionTypeRepo,
} from '@infra';
import { ContainerModule, interfaces } from 'inversify';
import { containerTokens } from '../container-tokens';
import { actionTokens } from '../tokens';

export const actionModule = new ContainerModule((bind: interfaces.Bind) => {
  bind<IActionMapper<any>>(actionTokens.mongoActionMapper).to(
    MongoActionMapper
  );

  bind<IActionRepo<any>>(actionTokens.mongoActionRepo).to(MongoActionRepo);

  bind<ICreateActionUseCase<any>>(actionTokens.createActionUseCase).to(
    CreateActionUseCase
  );

  bind<IActionTypeMapper>(actionTokens.mongoActionTypeMapper).to(
    MongoActionTypeMapper
  );

  bind<IActionTypeRepo>(actionTokens.mongoActionTypeRepo).to(
    MongoActionTypeRepo
  );

  bind<IGetActionTypeUseCase>(containerTokens.getActionTypeUseCase).to(
    GetActionTypeUseCase
  );
});
