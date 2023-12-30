import { containerTokens } from '@container';
import {
  IDeferredOperationRepo,
  IDeferredOperationMapper,
  DeferredOperationEntity,
  FailedToCreateOperationException,
  FailedToDeleteOperationException,
  OperationNotFoundException,
  NoCompletedOperationsException,
} from '@def-op';
import { IDatabaseErrorsPlugin, ITimePlugin } from '@shared';
import { Result } from '@shared';
import { injectable, inject } from 'inversify';
import { DeferredOperationModel } from '../models';

@injectable()
export class DeferredOperationRepo<OperationData>
  implements IDeferredOperationRepo<OperationData>
{
  public constructor(
    @inject(containerTokens.mongoDeferredOperationMapper)
    private readonly _deferredOperationMapper: IDeferredOperationMapper<OperationData>,

    @inject(containerTokens.databaseErrorsPlugin)
    private readonly _dbErrors: IDatabaseErrorsPlugin,

    @inject(containerTokens.timePlugin)
    private readonly _timePlugin: ITimePlugin
  ) {}

  public async save(
    data: DeferredOperationEntity<OperationData>
  ): Promise<Result<DeferredOperationEntity<OperationData>>> {
    if (!data.isNew)
      return Result.fail(
        new FailedToCreateOperationException('Operation already exists')
      );

    const modelData = this._deferredOperationMapper.toPersistence(data);
    if (!modelData.success) return Result.fail(modelData.error);
    const modelDataValue = modelData.toValue();

    const saved = await Result.tryAsync<any>(async () =>
      DeferredOperationModel.create(modelDataValue)
    );
    if (!saved.success)
      return Result.fail(
        new FailedToCreateOperationException(
          this._dbErrors.execute(saved.error)
        )
      );
    const savedData = saved.toValue();
    data.assignId(savedData._id.toString());

    return Result.ok(data);
  }

  public async deleteOne(id: string): Promise<Result<boolean>> {
    const deleted = await Result.tryAsync<any>(async () =>
      DeferredOperationModel.deleteOne({ _id: id })
    );
    if (!deleted.success)
      return Result.fail(
        new FailedToDeleteOperationException('Invalid id provided')
      );

    const deleteValue = deleted.toValue();

    if (deleteValue.deletedCount === 0)
      return Result.fail(new FailedToDeleteOperationException('Invalid id'));

    return Result.ok(true);
  }

  public async findOne(
    id: string
  ): Promise<Result<DeferredOperationEntity<OperationData>>> {
    const operation = await Result.tryAsync<any>(async () =>
      DeferredOperationModel.findOne({ _id: id })
    );
    if (!operation.success)
      return Result.fail(
        new OperationNotFoundException('Operation does not exist')
      );

    const operationValue = operation.toValue();
    if (!operationValue)
      return Result.fail(
        new OperationNotFoundException('Operation does not exist')
      );

    const entity = this._deferredOperationMapper.fromPersistence(
      operationValue,
      operationValue._id.toString()
    );
    if (!entity.success) return Result.fail(entity.error);
    const entityValue = entity.toValue();

    return Result.ok(entityValue);
  }

  public async getCompletedOperations(): Promise<
    Result<DeferredOperationEntity<any>[]>
  > {
    const now = this._timePlugin.createDate();
    const operations = await Result.tryAsync<any[]>(async () =>
      DeferredOperationModel.find({
        completes_at: { $lte: now },
      })
    );
    if (!operations.success)
      return Result.fail(
        new NoCompletedOperationsException(
          'No completed operations at this time'
        )
      );

    const operationsValue = operations.toValue();
    if (operationsValue.length === 0)
      return Result.fail(
        new NoCompletedOperationsException(
          'No completed operations at this time'
        )
      );

    const operationEntities =
      this._deferredOperationMapper.fromManyPersistence(operationsValue);
    if (!operationEntities.success) return Result.fail(operationEntities.error);

    return Result.ok(operationEntities.toValue());
  }

  public async updateOne(
    entity: DeferredOperationEntity<OperationData>
  ): Promise<Result<DeferredOperationEntity<OperationData>>> {
    const model = this._deferredOperationMapper.toPersistence(entity);
    if (!model.success) return Result.fail(model.error);
    const modelData = model.toValue();

    const updated = await Result.tryAsync(async () =>
      DeferredOperationModel.updateOne({ _id: entity.id.toString() }, modelData)
    );
    if (!updated.success) return Result.fail(updated.error);

    return Result.ok(entity);
  }

  public async deleteMany(): Promise<Result<boolean>> {
    const now = this._timePlugin.createDate();

    // delete all operations that have completed
    const deleted = await Result.tryAsync<any>(async () =>
      DeferredOperationModel.deleteMany({
        completes_at: { $lte: now },
      })
    );
    if (!deleted.success)
      return Result.fail(
        new FailedToDeleteOperationException(
          'No operations to delete at this time'
        )
      );

    return Result.ok(true);
  }

  public async getByAccountAndType(
    accountId: string,
    typeId: number
  ): Promise<Result<DeferredOperationEntity<any>>> {
    const found = await Result.tryAsync<any>(async () =>
      DeferredOperationModel.findOne({
        account_id: accountId,
        type_id: typeId,
      })
    );
    if (!found.success)
      return Result.fail(
        new OperationNotFoundException(
          'No operation found for account and type'
        )
      );
    const foundValue = found.toValue();

    const mapped = this._deferredOperationMapper.fromPersistence(
      foundValue,
      foundValue?._id.toString()
    );
    if (!mapped.success) return Result.fail(mapped.error);

    return Result.ok(mapped.toValue());
  }

  public async listByAccountAndType(
    accoundId: string,
    typeId: number
  ): Promise<Result<DeferredOperationEntity<OperationData>[]>> {
    const operations = await Result.tryAsync<any[]>(async () =>
      DeferredOperationModel.find({ account_id: accoundId, type_id: typeId })
    );
    if (!operations.success)
      return Result.fail(
        new OperationNotFoundException(
          'No operations found for the account by that type'
        )
      );

    const mapped = this._deferredOperationMapper.fromManyPersistence(
      operations.toValue()
    );
    if (!mapped.success) return Result.fail(mapped.error);

    return Result.ok(mapped.toValue());
  }
}
