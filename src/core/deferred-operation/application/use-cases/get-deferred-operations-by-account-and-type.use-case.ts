import { IGetAccountUseCase } from '@account';
import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { inject, injectable } from 'inversify';
import {
  DeferredOperationDto,
  GetDeferredOperationByAccountAndTypeDto,
} from '../dto';
import {
  IDeferredOperationRepo,
  IDeferredOperationTypeRepo,
} from '../interfaces';

export interface IGetDeferredOperationsByAccountAndTypeUseCase
  extends IUseCase<
    GetDeferredOperationByAccountAndTypeDto,
    DeferredOperationDto<any>[]
  > {}

@injectable()
export class GetDeferredOperationByAccountAndTypeUseCase
  implements IGetDeferredOperationsByAccountAndTypeUseCase
{
  public constructor(
    @inject(containerTokens.getAccountUseCase)
    private readonly _getAccountUseCase: IGetAccountUseCase,

    @inject(containerTokens.mongoDeferredOperationRepo)
    private readonly _deferredOperationRepo: IDeferredOperationRepo<any>,

    @inject(containerTokens.mongoDeferredOperationTypeRepo)
    private readonly _deferredOperationTypeRepo: IDeferredOperationTypeRepo
  ) {}

  public async execute(
    data?: GetDeferredOperationByAccountAndTypeDto
  ): Promise<Result<DeferredOperationDto<any>[]>> {
    const account = await this._getAccountUseCase.execute(data?.accountId);
    if (!account.success) return Result.fail(account.error);

    const operations = await this._deferredOperationRepo.listByAccountAndType(
      data?.accountId,
      data?.typeId
    );
    if (!operations.success) return Result.fail(operations.error);

    const operationType = await this._deferredOperationTypeRepo.findOneByTypeId(
      data.typeId
    );
    if (!operationType.success) return Result.fail(operationType.error);
    const operationTypValue = operationType.toValue();

    for (const operation of operations.toValue()) {
      operation.setType(operationTypValue);
    }

    const mapped = DeferredOperationDto.toMany(operations.toValue());
    if (!mapped.success) return Result.fail(mapped.error);

    return Result.ok(mapped.toValue());
  }
}
