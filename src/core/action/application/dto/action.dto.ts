import { Result } from '@shared';
import { ActionTypeDto } from '.';
import { ActionEntity } from '../../domain';

export class ActionDto<ActionData> {
  public constructor(
    public readonly type: ActionTypeDto,
    public readonly accountId: string,
    public readonly settlementId: string,
    public readonly data: ActionData,
    public readonly createdAt: Date,
    public readonly gameVersion: string
  ) {}

  public static to<ActionData>(
    data: ActionEntity<ActionData>
  ): Result<ActionDto<ActionData>> {
    const typeDto = ActionTypeDto.to(data?.actionType);
    if (!typeDto.success) return Result.fail(typeDto.error);

    const dto = new ActionDto<ActionData>(
      typeDto.toValue(),
      data.accountId,
      data.settlementId,
      data.data,
      data.createdAt.toValue(),
      data.gameVersion.number
    );

    return Result.ok(dto);
  }
}
