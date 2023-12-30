import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { inject, injectable } from 'inversify';
import { UpdateDeferredOperationDataDto, DeferredOperationDto } from '../dto';
import {
  IDeferredOperationRepo,
  IDeferredOperationTypeRepo,
} from '../interfaces';

export interface IUpdateDeferredOperationDataUseCase<OperationData>
  extends IUseCase<
    UpdateDeferredOperationDataDto<OperationData>,
    DeferredOperationDto<OperationData>
  > {}

@injectable()
export class UpdateDeferredOperationDataUseCase<OperationData>
  implements IUpdateDeferredOperationDataUseCase<OperationData>
{
  public constructor(
    @inject(containerTokens.mongoDeferredOperationRepo)
    private readonly _deferredOperationRepo: IDeferredOperationRepo<OperationData>,

    @inject(containerTokens.mongoDeferredOperationTypeRepo)
    private readonly _deferredOperationTypeRepo: IDeferredOperationTypeRepo
  ) {}

  public async execute(
    data?: UpdateDeferredOperationDataDto<OperationData>
  ): Promise<Result<DeferredOperationDto<OperationData>>> {
    const operation = await this._deferredOperationRepo.findOne(
      data?.operationId
    );
    if (!operation.success) return Result.fail(operation.error);
    const operationValue = operation.toValue();

    const opType = await this._deferredOperationTypeRepo.findOneByTypeId(
      operationValue.typeId
    );
    if (!opType.success) return Result.fail(opType.error);
    operationValue.setType(opType.toValue());

    const updated = operationValue.updateData(data?.data);
    if (!updated.success) return Result.fail(updated.error);

    const saved = await this._deferredOperationRepo.updateOne(operationValue);
    if (!saved.success) return Result.fail(saved.error);

    const dto = DeferredOperationDto.to(operationValue);
    if (!dto.success) return Result.fail(dto.error);

    return Result.ok(dto.toValue());
  }
}
