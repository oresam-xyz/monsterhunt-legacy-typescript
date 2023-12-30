import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { inject, injectable } from 'inversify';
import { DeferredOperationEntity } from '../../domain';
import { IDeferredOperationRepo } from '../interfaces';

export interface IGetDeferredOperationUseCase<OperationData>
  extends IUseCase<string, DeferredOperationEntity<OperationData>> {}

@injectable()
export class GetDeferredOperationUseCase<OperationData>
  implements IGetDeferredOperationUseCase<OperationData>
{
  public constructor(
    @inject(containerTokens.mongoDeferredOperationRepo)
    private readonly _deferredOperationRepo: IDeferredOperationRepo<OperationData>
  ) {}

  public async execute(
    data?: string
  ): Promise<Result<DeferredOperationEntity<OperationData>>> {
    const operation = await this._deferredOperationRepo.findOne(data);
    if (!operation.success) return Result.fail(operation.error);

    return Result.ok(operation.toValue());
  }
}
