import { DateVo, GameVersionVo, Result, UniqueEntityId } from '@shared';
import { CharacterAggregate, CharacterNameVo } from '../../domain';

export class CharacterDto {
  public constructor(
    public readonly id: string,
    public readonly slotId: string,
    public readonly name: string,
    public readonly accountId: string,
    public readonly createdAt: Date,
    public readonly gameVersion: string
  ) {}

  public static to(data: CharacterAggregate): Result<CharacterDto> {
    const value = new CharacterDto(
      data.id.toString(),
      data.slotId,
      data.name.toString(),
      data.accountId,
      data.createdAt.toValue(),
      data.gameVersion.number
    );

    return Result.ok(value);
  }

  public static toMany(entities: CharacterAggregate[]): Result<CharacterDto[]> {
    let dtos: CharacterDto[] = [];

    for (const character of entities) {
      const dto = CharacterDto.to(character);
      if (!dto.success) return Result.fail(dto.error);
      dtos.push(dto.toValue());
    }

    return Result.ok(dtos);
  }

  public static from(data: CharacterDto): Result<CharacterAggregate> {
    const name = CharacterNameVo.make(data?.name);
    const createdAt = DateVo.make(data?.createdAt);
    const gameVersion = GameVersionVo.make(data?.gameVersion);
    const id = UniqueEntityId.make(data?.id);

    const combined = Result.combine(name, createdAt, gameVersion, id);
    if (!combined.success) return Result.fail(combined.error);

    return CharacterAggregate.make(
      {
        name: name.toValue(),
        accountId: data?.accountId,
        slotId: data?.slotId,
        createdAt: createdAt.toValue(),
        gameVersion: gameVersion.toValue(),
      },
      id.toValue()
    );
  }
}
