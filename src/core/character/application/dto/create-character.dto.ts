import { container, containerTokens } from '@container';
import { DateVo, GameVersionVo, ITimePlugin, Result } from '@shared';
import { CharacterAggregate, CharacterNameVo } from '../../domain';

export class CreateCharacterDto {
  public constructor(
    public readonly name: string,
    public readonly accountId: string
  ) {}

  public static from(data: CreateCharacterDto): Result<CharacterAggregate> {
    const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
    const name = CharacterNameVo.make(data?.name);
    const createdAt = DateVo.make(timePlugin.createDate());

    const combined = Result.combine(name, createdAt);
    if (!combined.success) return Result.fail(combined.error);

    return CharacterAggregate.make({
      name: name.toValue(),
      accountId: data?.accountId,
      createdAt: createdAt.toValue(),
      gameVersion: GameVersionVo.make().toValue(),
    });
  }
}
