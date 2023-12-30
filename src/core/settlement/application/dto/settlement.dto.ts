import { Result, DiscordIdVo, DateVo } from '@shared';
import { SettlementAggregate, SettlementNameVo } from '../../domain';

export class SettlementDto {
  public constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly discordId: string,
    public readonly createdAt: Date
  ) {}

  public static from(data: SettlementDto): Result<SettlementAggregate> {
    const name = SettlementNameVo.make(data?.name);
    const discordId = DiscordIdVo.make(data?.discordId);
    const createdAt = DateVo.make(data?.createdAt);

    const combined = Result.combine(name, discordId, createdAt);
    if (!combined.success) return Result.fail(combined.error);

    return SettlementAggregate.make({
      name: name.toValue(),
      discordId: discordId.toValue(),
      createdAt: createdAt.toValue(),
    });
  }

  public static to(entity: SettlementAggregate): Result<SettlementDto> {
    const value = new SettlementDto(
      entity.id.toString(),
      entity.name.toString(),
      entity.discordId.toString(),
      entity.createdAt.toValue()
    );

    return Result.ok(value);
  }
}
