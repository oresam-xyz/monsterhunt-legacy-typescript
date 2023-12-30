import { Result, DateVo } from '@shared';
import { DeferredOperationEntity } from '../../domain';
import { DeferredOperationTypeDto } from './deferred-operation-type.dto';

export class DeferredOperationDto<OperationData> {
  public constructor(
    public readonly id: string,
    public readonly type: DeferredOperationTypeDto,
    public readonly typeId: number,
    public readonly accountId: string,
    public readonly data: OperationData,
    public readonly startedAt: Date,
    public readonly completesAt: Date,
    public readonly characterId?: string
  ) {}

  public static from<OperationData>(
    data: DeferredOperationDto<OperationData>
  ): Result<DeferredOperationEntity<OperationData>> {
    // the started at date does not need to be controlled by the time plugin
    // it is okay for it to just follow local time, as it is only a reference for when it started
    // but it does not impact anything important
    const startedAt = DateVo.make(data?.startedAt ?? new Date());
    const completesAt = DateVo.make(data?.completesAt);

    const combinedResult = Result.combine(startedAt, completesAt);
    if (!combinedResult.success) return Result.fail(combinedResult.error);

    return DeferredOperationEntity.make({
      typeId: data?.typeId,
      accountId: data?.accountId,
      characterId: data?.characterId,
      data: data?.data,
      startedAt: startedAt.toValue(),
      completesAt: completesAt.toValue(),
    });
  }

  public static to<OperationData>(
    entity: DeferredOperationEntity<OperationData>
  ): Result<DeferredOperationDto<OperationData>> {
    const type = DeferredOperationTypeDto.to(entity.type);
    if (!type.success) return Result.fail(type.error);

    const value = new DeferredOperationDto(
      entity.id.toString(),
      type.toValue(),
      entity?.typeId,
      entity?.accountId,
      entity?.data,
      entity?.startedAt.toValue(),
      entity?.completesAt.toValue()
    );

    return Result.ok(value);
  }

  public static toMany<OperationData>(
    entities: DeferredOperationEntity<OperationData>[]
  ): Result<DeferredOperationDto<OperationData>[]> {
    const dtos: DeferredOperationDto<OperationData>[] = [];

    for (const entity of entities) {
      const dto = DeferredOperationDto.to(entity);
      if (!dto.success) return Result.fail(dto.error);
      dtos.push(dto.toValue());
    }

    return Result.ok(dtos);
  }
}
