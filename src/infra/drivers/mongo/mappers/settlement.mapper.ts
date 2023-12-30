import { containerTokens } from '@container';
import {
  ISettlementMapper,
  SettlementAggregate,
  SettlementNameVo,
} from '@settlement';
import { DiscordIdVo, DateVo, UniqueEntityId } from '@shared';
import { Result } from '@shared';
import { injectable, inject } from 'inversify';
import { ISettlementModel } from '../models';

@injectable()
export class SettlementMapper implements ISettlementMapper {
  public constructor() {}

  public toPersistence(data: SettlementAggregate): Result<any> {
    const value: ISettlementModel = {
      name: data?.name.toString(),
      discord_id: data?.discordId.toString(),
      created_at: data?.createdAt.toValue(),
    };

    return Result.ok(value);
  }

  public fromPersistence(
    data: ISettlementModel,
    id?: string
  ): Result<SettlementAggregate> {
    const name = SettlementNameVo.make(data?.name);
    const discordId = DiscordIdVo.make(data?.discord_id);
    const createdAt = DateVo.make(data?.created_at);

    const combined = Result.combine(name, discordId, createdAt);
    if (!combined.success) return Result.fail(combined.error);

    return SettlementAggregate.make(
      {
        name: name.toValue(),
        discordId: discordId.toValue(),
        createdAt: createdAt.toValue(),
      },
      UniqueEntityId.make(id).toValue()
    );
  }
}
