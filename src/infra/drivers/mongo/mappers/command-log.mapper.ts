import {
  ICommandLogMapper,
  CommandLogEntity,
  CommandKeyVo,
  CommandUseResponseVo,
  CommandLogDto,
} from '@cmd';
import { containerTokens } from '@container';
import { ITimePlugin, DateVo, GameVersionVo } from '@shared';
import { Result } from '@shared';
import { injectable, inject } from 'inversify';
import { Types } from 'mongoose';
import { ICommandLogModel } from '../models/command-log.model';

@injectable()
export class MongoCommandLogMapper implements ICommandLogMapper {
  public constructor(
    @inject(containerTokens.timePlugin)
    private readonly _timePlugin: ITimePlugin
  ) {}

  public toPersistence(data: CommandLogEntity): Result<ICommandLogModel> {
    const model: ICommandLogModel = {
      account_id: new Types.ObjectId(data.accountId),
      used_at: data.usedAt.toValue(),
      response_result: data.response.result,
      response_time: data.response.time,
      key: data.commandKey.toString(),
      usage: data?.usage,
      error: data.response?.error,
      game_version: data.version.number,
    };

    return Result.ok(model);
  }
}
