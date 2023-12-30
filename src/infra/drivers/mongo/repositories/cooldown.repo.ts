import { containerTokens } from '@container';
import {
  ICooldownRepo,
  ICooldownMapper,
  CooldownEntity,
  FailedToUpdateCooldownException,
  CooldownNotFoundException,
} from '@cooldown';
import { Result } from '@shared';
import { injectable, inject } from 'inversify';
import { CooldownModel } from '../models';

@injectable()
export class MongoCooldownRepo implements ICooldownRepo {
  public constructor(
    @inject(containerTokens.mongoCooldownMapper)
    private readonly _cooldownMapper: ICooldownMapper
  ) {}

  public async save(data: CooldownEntity): Promise<Result<CooldownEntity>> {
    const mapped = this._cooldownMapper.toPersistence(data);
    if (!mapped.success) return Result.fail(mapped.error);

    // either create a new instance or update one
    const res = await Result.tryAsync<any>(async () =>
      CooldownModel.updateOne(
        { account_id: data.accountId, key: data.key.toString() },
        mapped.toValue(),
        { upsert: true }
      )
    );
    if (!res.success) return Result.fail(new FailedToUpdateCooldownException());

    return Result.ok(data);
  }

  public async listAllByAccount(
    accountId: string
  ): Promise<Result<CooldownEntity[]>> {
    const list = await Result.tryAsync<any[]>(async () =>
      CooldownModel.find({ account_id: accountId })
    );
    if (!list.success) return Result.fail(new CooldownNotFoundException());

    const cooldowns = this._cooldownMapper.fromManyPersistence(list.toValue());
    if (!cooldowns.success) return Result.fail(cooldowns.error);

    return Result.ok(cooldowns.toValue());
  }
}
