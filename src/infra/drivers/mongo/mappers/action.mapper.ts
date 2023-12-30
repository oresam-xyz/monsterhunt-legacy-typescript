import {
  IActionMapper,
  IActionTypeMapper,
  ActionEntity,
  ActionDto,
  ActionTypeDto,
} from '@action';
import { containerTokens } from '@container';
import { ITimePlugin, Result, DateVo, GameVersionVo } from '@shared';
import { injectable, inject } from 'inversify';
import { Types } from 'mongoose';
import { IActionModel } from '../models';

@injectable()
export class MongoActionMapper<ActionData>
  implements IActionMapper<ActionData>
{
  public constructor() {}
  public toPersistence(data: ActionEntity<ActionData>): Result<any> {
    const modelData: IActionModel = {
      type_id: data.actionType.typeId,
      account_id: data?.accountId ? new Types.ObjectId(data.accountId) : null,
      settlement_id: data?.settlementId
        ? new Types.ObjectId(data.settlementId)
        : null,
      data: data.data,
      game_version: data.gameVersion.number,
    };

    return Result.ok(modelData);
  }

  public toGeneralAction(
    action: ActionDto<ActionData>
  ): Result<ActionDto<ActionData>> {
    const createdActionDto = new ActionDto(
      new ActionTypeDto(
        9000,
        action.type.name,
        'actionCreate',
        action.type.message
      ),
      action.accountId,
      action.settlementId,
      action.data,
      action.createdAt,
      action.gameVersion
    );

    return Result.ok(createdActionDto);
  }
}
