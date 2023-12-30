import { BooleanVo, DateVo, Entity, UniqueEntityId } from '@shared';
import { Guard, Result } from '@shared';

export interface CharacterSlotProps {
  active: BooleanVo;
  characterId?: string;
  createdAt: DateVo;
}

export class CharacterSlotEntity extends Entity<CharacterSlotProps> {
  private constructor(props: CharacterSlotProps, id?: UniqueEntityId) {
    super(props, id);
  }

  get active(): BooleanVo {
    return this.props.active;
  }

  get characterId(): string {
    return this.props.characterId;
  }

  get createdAt(): DateVo {
    return this.props.createdAt;
  }

  private static makeDefaultSlot(): Result<CharacterSlotEntity> {
    return CharacterSlotEntity.make({
      active: BooleanVo.make().toValue(),
      createdAt: DateVo.make(new Date()).toValue(),
      characterId: null,
    });
  }

  public static make(
    props?: CharacterSlotProps,
    id?: UniqueEntityId
  ): Result<CharacterSlotEntity> {
    if (!props) return CharacterSlotEntity.makeDefaultSlot();
    const validProps = Guard.againstInvalidTypeBulk([
      { name: 'active', arg: props?.active, target: BooleanVo },
      { name: 'createdAt', arg: props?.createdAt, target: DateVo },
      {
        name: 'characterId',
        arg: props?.characterId,
        target: 'string',
        optional: true,
      },
    ]);
    if (!validProps.success) return Result.fail(validProps.error);

    const value = new CharacterSlotEntity(props, id);

    return Result.ok(value);
  }

  public setCharacterId(id: string): void {
    this.props.characterId = id;
  }
}
