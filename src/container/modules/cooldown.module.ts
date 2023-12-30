import {
  ICooldownMapper,
  ICooldownRepo,
  IUpdateCooldownUseCase,
  UpdateCooldownUseCase,
  IGetAccountCooldownsUseCase,
  GetAccountCooldownsUseCase,
} from '@cooldown';
import { MongoCooldownMapper, MongoCooldownRepo } from '@infra';
import { ContainerModule, interfaces } from 'inversify';
import { cooldownTokens } from '../tokens';

export const cooldownModule = new ContainerModule((bind: interfaces.Bind) => {
  bind<ICooldownMapper>(cooldownTokens.mongoCooldownMapper).to(
    MongoCooldownMapper
  );

  bind<ICooldownRepo>(cooldownTokens.mongoCooldownRepo).to(MongoCooldownRepo);

  bind<IUpdateCooldownUseCase>(cooldownTokens.updateCooldownUseCase).to(
    UpdateCooldownUseCase
  );

  bind<IGetAccountCooldownsUseCase>(
    cooldownTokens.getAccountCooldownsUseCase
  ).to(GetAccountCooldownsUseCase);
});
