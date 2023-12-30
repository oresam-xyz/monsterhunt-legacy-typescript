import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { injectable, inject } from 'inversify';
import { DeferredOperationEntity } from '../../domain';
import {
  IDeferredOperationRepo,
  IDeferredOperationTypeRepo,
} from '../interfaces';

export interface IGetCompletedOperationsUseCase
  extends IUseCase<null, DeferredOperationEntity<any>[]> {}

@injectable()
export class GetCompletedOperationsUseCase
  implements IGetCompletedOperationsUseCase
{
  public constructor(
    @inject(containerTokens.mongoDeferredOperationRepo)
    private readonly _deferredOperationRepo: IDeferredOperationRepo<any>,

    @inject(containerTokens.mongoDeferredOperationTypeRepo)
    private readonly _deferredOperationTypeRepo: IDeferredOperationTypeRepo
  ) {}

  public async execute(): Promise<Result<DeferredOperationEntity<any>[]>> {
    const operations =
      await this._deferredOperationRepo.getCompletedOperations();
    if (!operations.success) return Result.fail(operations.error);

    const operationValues = operations.toValue();

    // loop all of the operations and set their types
    for (const operation of operationValues) {
      const type = await this._deferredOperationTypeRepo.findOneByTypeId(
        operation.typeId
      );
      if (!type.success) return Result.fail(type.error);
      operation.setType(type.toValue());
    }

    return Result.ok(operationValues);
  }
}
