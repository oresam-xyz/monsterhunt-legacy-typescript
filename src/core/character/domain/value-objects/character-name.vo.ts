import { Normalizer, ValueObject } from '@shared';
import { Guard, Result } from '@shared';

export interface CharacterNameProps {
  value: string;
}

export class CharacterNameVo extends ValueObject<CharacterNameProps> {
  private constructor(name: string) {
    super({ value: name });
  }

  public toString(): string {
    return this.props.value;
  }

  public toValue(): string {
    return this.props.value;
  }

  public static make(name: string): Result<CharacterNameVo> {
    const validProp = Guard.againstInvalidType('name', name, 'string');
    if (!validProp.success) return Result.fail(validProp.error);
    const normalizedName = Normalizer.create(name)
      .removeTags()
      .removeNonAlphanum()
      .trim()
      .toString();

    const validLength = Guard.againstInvalidRange(
      'name',
      normalizedName,
      2,
      +process.env.MAX_CHARACTER_NAME_LENGTH
    );
    if (!validLength.success) return Result.fail(validLength.error);

    const value = new CharacterNameVo(normalizedName);

    return Result.ok(value);
  }
}
