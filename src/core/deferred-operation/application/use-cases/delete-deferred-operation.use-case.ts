import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { inject, injectable } from 'inversify';
import { IDeferredOperationRepo } from '../interfaces';

export interface IDeleteDeferredOperationUseCase
  extends IUseCase<string, null> {}

@injectable()
export class DeleteDeferredOperationUseCase<OperationData>
  implements IDeleteDeferredOperationUseCase
{
  public constructor(
    @inject(containerTokens.mongoDeferredOperationRepo)
    private readonly _deferredOperationRepo: IDeferredOperationRepo<OperationData>
  ) {}

  public async execute(data?: string): Promise<Result<null>> {
    const deleted = await this._deferredOperationRepo.deleteOne(data);
    if (!deleted.success) return Result.fail(deleted.error);

    return Result.ok(null);
  }
}
