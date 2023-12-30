import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { inject, injectable } from 'inversify';
import { CreateDeferredOperationDto, DeferredOperationDto } from '../dto';
import {
  IDeferredOperationRepo,
  IDeferredOperationTypeRepo,
} from '../interfaces';

export interface ICreateDeferredOperationUseCase<OperationData>
  extends IUseCase<
    CreateDeferredOperationDto<OperationData>,
    DeferredOperationDto<OperationData>
  > {}

@injectable()
export class CreateDeferredOperationUseCase<OperationData>
  implements ICreateDeferredOperationUseCase<OperationData>
{
  public constructor(
    @inject(containerTokens.mongoDeferredOperationRepo)
    private readonly _deferredOperationRepo: IDeferredOperationRepo<OperationData>,

    @inject(containerTokens.mongoDeferredOperationTypeRepo)
    private readonly _deferredOperationTypeRepo: IDeferredOperationTypeRepo
  ) {}

  public async execute(
    data?: CreateDeferredOperationDto<OperationData>
  ): Promise<Result<DeferredOperationDto<OperationData>>> {
    // convert to entity
    const entity = CreateDeferredOperationDto.from(data);
    if (!entity.success) return Result.fail(entity.error);
    const entityValue = entity.toValue();

    // get the type
    const type = await this._deferredOperationTypeRepo.findOneByTypeId(
      data?.typeId
    );
    if (!type.success) return Result.fail(type.error);
    entityValue.setType(type.toValue());

    // persist
    const saved = await this._deferredOperationRepo.save(entityValue);
    if (!saved.success) return Result.fail(saved.error);

    const dto = DeferredOperationDto.to(entityValue);
    if (!dto.success) return Result.fail(dto.error);
    const dtoValue = dto.toValue();

    return Result.ok(dtoValue);
  }
}
