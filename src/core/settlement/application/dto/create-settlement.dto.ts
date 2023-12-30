import { container, containerTokens } from '@container';
import { Result, DiscordIdVo, DateVo, ITimePlugin } from '@shared';
import { SettlementAggregate, SettlementNameVo } from '../../domain';

export class CreateSettlementDto {
  public constructor(
    public readonly name: string,
    public readonly discordId: string
  ) {}

  public static from(data: CreateSettlementDto): Result<SettlementAggregate> {
    const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
    const name = SettlementNameVo.make(data?.name);
    const discordId = DiscordIdVo.make(data?.discordId);
    const createdAt = DateVo.make(timePlugin.createDate());

    const combined = Result.combine(name, discordId, createdAt);
    if (!combined.success) return Result.fail(combined.error);

    return SettlementAggregate.make({
      name: name.toValue(),
      discordId: discordId.toValue(),
      createdAt: createdAt.toValue(),
    });
  }
}
