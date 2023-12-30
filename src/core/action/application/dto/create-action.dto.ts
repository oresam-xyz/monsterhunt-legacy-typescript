import { container, containerTokens } from '@container';
import { DateVo, GameVersionVo, ITimePlugin, Result } from '@shared';
import { ActionEntity } from '../../domain';

export class CreateActionDto<ActionData> {
  public constructor(
    public readonly typeId: number,
    public readonly accountId: string,
    public readonly settlementId: string,
    public readonly data: ActionData
  ) {}

  public static from<ActionData>(
    data: CreateActionDto<ActionData>
  ): Result<ActionEntity<ActionData>> {
    const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
    const createdAt = DateVo.make(timePlugin.createDate());

    const combined = Result.combine(createdAt);
    if (!combined.success) return Result.fail(combined.error);

    return ActionEntity.make({
      typeId: data?.typeId,
      accountId: data?.accountId,
      settlementId: data?.settlementId,
      data: data?.data,
      createdAt: createdAt.toValue(),
      gameVersion: GameVersionVo.make().toValue(),
    });
  }
}
