import { container, containerTokens } from '@container';
import { Result, ITimePlugin, DateVo } from '@shared';
import { CooldownEntity, CooldownKeyVo } from '../../domain';

export class CreateOrUpdateCooldownDto {
  public constructor(
    public readonly accountId: string,
    public readonly key: string
  ) {}

  public static from(data: any): Result<CooldownEntity> {
    const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
    const key = CooldownKeyVo.make(data?.key);

    const combined = Result.combine(key);
    if (!combined.success) return Result.fail(combined.error);

    return CooldownEntity.make({
      accountId: data?.accountId,
      key: key.toValue(),
      lastUsedAt: DateVo.make(timePlugin.createDate()).toValue(),
    });
  }
}
