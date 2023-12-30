import { containerTokens } from '@container';
import {
  ICooldownMapper,
  CooldownEntity,
  CooldownKeyVo,
  CooldownDto,
} from '@cooldown';
import { ITimePlugin, DateVo } from '@shared';
import { Result } from '@shared';
import { injectable, inject } from 'inversify';
import { Types } from 'mongoose';
import { CooldownModel } from '../models';

@injectable()
export class MongoCooldownMapper implements ICooldownMapper {
  public constructor(
    @inject(containerTokens.timePlugin)
    private readonly _timePlugin: ITimePlugin
  ) {}

  public toPersistence(data: CooldownEntity): Result<CooldownModel> {
    const value: CooldownModel = {
      account_id: new Types.ObjectId(data?.accountId),
      key: data?.key?.toString(),
      lastUsedAt: data?.lastUsedAt.toValue(),
    };

    return Result.ok(value);
  }

  public fromPersistence(
    data: CooldownModel,
    id?: string
  ): Result<CooldownEntity> {
    const key = CooldownKeyVo.make(data?.key);
    const lastUsedAt = DateVo.make(data?.lastUsedAt);

    const combined = Result.combine(key, lastUsedAt);
    if (!combined.success) return Result.fail(combined.error);

    return CooldownEntity.make({
      accountId: data?.account_id.toString(),
      key: key.toValue(),
      lastUsedAt: lastUsedAt.toValue(),
    });
  }

  public fromManyPersistence(data: any[]): Result<CooldownEntity[]> {
    const converted: CooldownEntity[] = [];

    for (const model of data) {
      const obj = this.fromPersistence(model);
      if (!obj.success) return Result.fail(obj.error);
      converted.push(obj.toValue());
    }

    return Result.ok(converted);
  }
}
