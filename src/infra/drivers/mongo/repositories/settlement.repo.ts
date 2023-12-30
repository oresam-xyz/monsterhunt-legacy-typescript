import { containerTokens } from '@container';
import {
  ISettlementRepo,
  ISettlementMapper,
  SettlementAggregate,
  FailedToCreateSettlementException,
  SettlementNotFoundException,
} from '@settlement';
import { Result } from '@shared';
import { injectable, inject } from 'inversify';
import { isValidObjectId, Types } from 'mongoose';
import { SettlementModel } from '../models';

@injectable()
export class SettlementRepo implements ISettlementRepo {
  public constructor(
    @inject(containerTokens.mongoSettlementMapper)
    private readonly _settlementMapper: ISettlementMapper
  ) {}

  public async save(
    data: SettlementAggregate
  ): Promise<Result<SettlementAggregate>> {
    if (!data?.isNew)
      return Result.fail(
        new FailedToCreateSettlementException('Entity already exists')
      );

    const model = this._settlementMapper.toPersistence(data);
    if (!model.success) return Result.fail(model.error);

    const saved = await Result.tryAsync<any>(async () =>
      SettlementModel.create(model.toValue())
    );
    if (!saved.success || !saved.toValue())
      return Result.fail(
        new FailedToCreateSettlementException('Invalid data provided')
      );
    const savedValue = saved.toValue();

    data.assignId(savedValue?._id.toString());

    return Result.ok(data);
  }

  public async findOne(id: string): Promise<Result<SettlementAggregate>> {
    const searchOptions = isValidObjectId(id)
      ? { _id: new Types.ObjectId(id) }
      : { $or: [{ discord_id: id }] };

    const found = await Result.tryAsync<any>(async () =>
      SettlementModel.findOne(searchOptions)
    );
    if (!found.success)
      return Result.fail(
        new SettlementNotFoundException('No settlement found with that id')
      );
    const value = found.toValue();

    const mapped = this._settlementMapper.fromPersistence(
      value,
      value?._id.toString()
    );
    if (!mapped.success) return Result.fail(mapped.error);

    return Result.ok(mapped.toValue());
  }

  public async count(): Promise<number> {
    return SettlementModel.countDocuments();
  }
}
