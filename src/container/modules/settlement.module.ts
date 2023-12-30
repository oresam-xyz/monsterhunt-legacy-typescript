import { SettlementMapper, SettlementRepo } from '@infra';
import {
  ISettlementMapper,
  ICreateSettlementUseCase,
  CreateSettlementUseCase,
  IGetSettlementUseCase,
  GetSettlementUseCase,
  ISettlementRepo,
} from '@settlement';
import { ContainerModule, interfaces } from 'inversify';
import { settlementTokens } from '../tokens';

export const settlementModule = new ContainerModule((bind: interfaces.Bind) => {
  bind<ISettlementMapper>(settlementTokens.mongoSettlementMapper).to(
    SettlementMapper
  );

  bind<ISettlementRepo>(settlementTokens.mongoSettlementRepo).to(
    SettlementRepo
  );

  bind<ICreateSettlementUseCase>(settlementTokens.createSettlementUseCase).to(
    CreateSettlementUseCase
  );

  bind<IGetSettlementUseCase>(settlementTokens.getSettlementUseCase).to(
    GetSettlementUseCase
  );
});
