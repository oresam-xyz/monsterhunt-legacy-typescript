import { container, containerTokens } from '@container';
import { Result, DateVo, ITimePlugin } from '@shared';
import { CooldownEntity, CooldownKeyVo } from '../../domain';

export class CooldownDto {
  public constructor(
    public readonly accountId: string,
    public readonly key: string,
    public readonly lastUsedAt: Date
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

  public static to(entity: CooldownEntity): Result<CooldownDto> {
    const value = new CooldownDto(
      entity.accountId,
      entity.key.toString(),
      entity.lastUsedAt.toValue()
    );

    return Result.ok(value);
  }

  public static toMany(entities: CooldownEntity[]): Result<CooldownDto[]> {
    const converted: CooldownDto[] = [];

    for (const entity of entities) {
      const dto = CooldownDto.to(entity);
      if (!dto.success) return Result.fail(dto.error);
      converted.push(dto.toValue());
    }

    return Result.ok(converted);
  }
}
