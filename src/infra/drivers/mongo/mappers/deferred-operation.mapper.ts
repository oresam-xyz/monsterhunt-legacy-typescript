import { IDeferredOperationMapper, DeferredOperationEntity } from '@def-op';
import { DateVo, FailedToMapObjectException, UniqueEntityId } from '@shared';
import { Result } from '@shared';
import { injectable, inject } from 'inversify';
import { Types } from 'mongoose';
import { IDeferredOperationModel } from '../models/deferred-operation.model';

@injectable()
export class MongoDeferredOperationMapper<OperationData>
  implements IDeferredOperationMapper<OperationData>
{
  public constructor() {}

  public toPersistence(
    data: DeferredOperationEntity<OperationData>
  ): Result<any> {
    const model: IDeferredOperationModel = {
      type_id: data?.typeId,
      data: data?.data,
      account_id: new Types.ObjectId(data?.accountId),
      character_id: data?.characterId
        ? new Types.ObjectId(data?.characterId)
        : null,
      started_at: data?.startedAt.toValue(),
      completes_at: data?.completesAt.toValue(),
    };

    return Result.ok(model);
  }

  public fromPersistence(
    data: IDeferredOperationModel,
    id?: string
  ): Result<DeferredOperationEntity<OperationData>> {
    if (data == null || id == null)
      return Result.fail(new FailedToMapObjectException());

    return DeferredOperationEntity.make<OperationData>(
      {
        typeId: data?.type_id,
        accountId: data?.account_id.toString(),
        characterId: data?.character_id?.toString(),
        data: data?.data,
        startedAt: DateVo.make(data?.started_at).toValue(),
        completesAt: DateVo.make(data?.completes_at).toValue(),
      },
      UniqueEntityId.make(id).toValue()
    );
  }

  public fromManyPersistence(
    data: any[]
  ): Result<DeferredOperationEntity<OperationData>[]> {
    const results = data.map(op => this.fromPersistence(op, op._id.toString()));
    const converted: DeferredOperationEntity<any>[] = [];

    results.forEach(res => {
      if (!res.success) return;
      converted.push(res.toValue());
    });

    return Result.ok(converted);
  }
}
