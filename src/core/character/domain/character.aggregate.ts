import { DateVo, GameVersionVo, AggregateRoot, UniqueEntityId } from '@shared';
import { Guard, Result } from '@shared';

import { CharacterNameVo } from './value-objects';

export interface CharacterProps {
  name: CharacterNameVo;
  accountId: string;
  slotId?: string;
  createdAt: DateVo;
  gameVersion: GameVersionVo;
}

export class CharacterAggregate extends AggregateRoot<CharacterProps> {
  private constructor(props: CharacterProps, id?: UniqueEntityId) {
    super(props, id);
  }

  get name(): CharacterNameVo {
    return this.props.name;
  }

  get accountId(): string {
    return this.props.accountId;
  }

  get slotId(): string {
    return this.props.slotId;
  }

  get createdAt(): DateVo {
    return this.props.createdAt;
  }

  get gameVersion(): GameVersionVo {
    return this.props.gameVersion;
  }

  public toString(): string {
    return this.props.name.toString();
  }

  public static make(
    props: CharacterProps,
    id?: UniqueEntityId
  ): Result<CharacterAggregate> {
    const validProps = Guard.againstInvalidTypeBulk([
      { name: 'name', arg: props?.name, target: CharacterNameVo },
      { name: 'accountId', arg: props?.accountId, target: 'string' },
      { name: 'slotId', arg: props?.slotId, target: 'string', optional: true }, // optional because we are creating the character
      { name: 'createdAt', arg: props?.createdAt, target: DateVo },
      { name: 'gameVersion', arg: props?.gameVersion, target: GameVersionVo },
    ]);
    if (!validProps.success) return Result.fail(validProps.error);

    const value = new CharacterAggregate(props, id);

    return Result.ok(value);
  }

  public setSlotId(id: string): void {
    this.props.slotId = id;
  }

  /**
   * Update the name of this character
   * @param name The name to update the character to
   */
  public updateName(name: string): Result<CharacterNameVo> {
    const isValid = CharacterNameVo.make(name);
    if (!isValid.success) return Result.fail(isValid.error);

    const value = isValid.toValue();
    this.props.name = value;
    return Result.ok(value);
  }
}
