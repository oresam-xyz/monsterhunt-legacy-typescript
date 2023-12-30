import {
  ICreateDeferredOperationUseCase,
  CreateDeferredOperationUseCase,
  IDeleteDeferredOperationUseCase,
  DeleteDeferredOperationUseCase,
  IGetDeferredOperationUseCase,
  GetDeferredOperationUseCase,
  IEndCompletedOperationsUseCase,
  EndCompletedOperationsUseCase,
  IGetCompletedOperationsUseCase,
  GetCompletedOperationsUseCase,
  IUpdateDeferredOperationDataUseCase,
  UpdateDeferredOperationDataUseCase,
  IGetDeferredOperationsByAccountAndTypeUseCase,
  GetDeferredOperationByAccountAndTypeUseCase,
  IDeferredOperationMapper,
  IDeferredOperationRepo,
  IDeferredOperationTypeMapper,
  IDeferredOperationTypeRepo,
} from '@def-op';
import {
  MongoDeferredOperationTypeMapper,
  MongoDeferredOperationMapper,
  DeferredOperationRepo,
  DeferredOperationTypeRepo,
} from '@infra';
import { ContainerModule, interfaces } from 'inversify';
import { containerTokens } from '../container-tokens';
import { deferredOperationTokens } from '../tokens';

export const deferredOperationModule = new ContainerModule(
  (bind: interfaces.Bind) => {
    bind<IDeferredOperationTypeMapper>(
      deferredOperationTokens.mongoDeferredOperationTypeMapper
    ).to(MongoDeferredOperationTypeMapper);

    bind<IDeferredOperationMapper<any>>(
      deferredOperationTokens.mongoDeferredOperationMapper
    ).to(MongoDeferredOperationMapper);

    bind<IDeferredOperationRepo<any>>(
      deferredOperationTokens.mongoDeferredOperationRepo
    ).to(DeferredOperationRepo);

    bind<IDeferredOperationTypeRepo>(
      deferredOperationTokens.mongoDeferredOperationTypeRepo
    ).to(DeferredOperationTypeRepo);

    bind<ICreateDeferredOperationUseCase<any>>(
      deferredOperationTokens.createDeferredOperationUseCase
    ).to(CreateDeferredOperationUseCase);

    bind<IDeleteDeferredOperationUseCase>(
      deferredOperationTokens.deleteDeferredOperationUseCase
    ).to(DeleteDeferredOperationUseCase);

    bind<IGetDeferredOperationUseCase<any>>(
      deferredOperationTokens.getDeferredOperationUseCase
    ).to(GetDeferredOperationUseCase);

    bind<IEndCompletedOperationsUseCase>(
      deferredOperationTokens.endCompletedOperationsUseCase
    ).to(EndCompletedOperationsUseCase);

    bind<IGetCompletedOperationsUseCase>(
      deferredOperationTokens.getCompletedOperationsUseCase
    ).to(GetCompletedOperationsUseCase);

    bind<IUpdateDeferredOperationDataUseCase<any>>(
      containerTokens.updateDeferredOperationDataUseCase
    ).to(UpdateDeferredOperationDataUseCase);

    bind<IGetDeferredOperationsByAccountAndTypeUseCase>(
      deferredOperationTokens.getDeferredOperationsByAccountAndType
    ).to(GetDeferredOperationByAccountAndTypeUseCase);
  }
);
