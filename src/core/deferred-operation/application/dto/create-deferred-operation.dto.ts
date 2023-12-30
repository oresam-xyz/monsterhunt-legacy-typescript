import { container, containerTokens } from '@container';
import { Result, DateVo, ITimePlugin } from '@shared';
import { DeferredOperationEntity } from '../../domain';

export class CreateDeferredOperationDto<OperationData> {
  public constructor(
    public readonly typeId: number,
    public readonly accountId: string,
    public readonly data: OperationData,
    public readonly completesAt: Date,
    public readonly characterId?: string
  ) {}

  public static from<OperationData>(
    data: CreateDeferredOperationDto<OperationData>
  ): Result<DeferredOperationEntity<OperationData>> {
    const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
    // the started at date does not need to be controlled by the time plugin
    // it is okay for it to just follow local time, as it is only a reference for when it started
    // but it does not impact anything important
    const startedAt = DateVo.make(timePlugin.createDate());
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
}
