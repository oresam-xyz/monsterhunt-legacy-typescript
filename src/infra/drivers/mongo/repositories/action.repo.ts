import {
  IActionRepo,
  IActionMapper,
  ActionEntity,
  FailedToCreateActionException,
  FailedToDeleteActionsException,
} from '@action';
import { containerTokens } from '@container';
import { InvalidEntityIdException } from '@shared';
import { Result } from '@shared';
import { injectable, inject } from 'inversify';
import { isValidObjectId, Types } from 'mongoose';
import { ActionModel } from '../models';

@injectable()
export class MongoActionRepo<ActionData> implements IActionRepo<ActionData> {
  public constructor(
    @inject(containerTokens.mongoActionMapper)
    private readonly _actionMapper: IActionMapper<ActionData>
  ) {}

  public async save(
    data: ActionEntity<ActionData>
  ): Promise<Result<ActionEntity<ActionData>>> {
    if (!data.isNew)
      return Result.fail(
        new FailedToCreateActionException('Action already exists')
      );

    const actionModel = this._actionMapper.toPersistence(data);
    if (!actionModel.success) return Result.fail(actionModel.error);

    const actionModelData = actionModel.toValue();
    const saved = await Result.tryAsync<any>(async () =>
      ActionModel.create(actionModelData)
    );
    if (!saved.success) return Result.fail(saved.error);
    const savedValue = saved.toValue();

    data.assignId(savedValue._id.toString());

    return Result.ok(data);
  }

  public async deleteManyByAccount(accountId: string): Promise<Result<number>> {
    if (!isValidObjectId(accountId))
      return Result.fail(new InvalidEntityIdException());

    const deleted = await Result.tryAsync<any>(async () =>
      ActionModel.deleteMany({ account_id: new Types.ObjectId(accountId) })
    );
    if (!deleted.success)
      return Result.fail(new FailedToDeleteActionsException());

    const deleteCount = deleted.toValue()?.deletedCount ?? 0;
    return Result.ok(deleteCount);
  }
}
