import { Normalizer, ValueObject } from '@shared';
import { Guard, Result } from '@shared';

export interface SettlementNameProps {
  value: string;
}

export class SettlementNameVo extends ValueObject<SettlementNameProps> {
  private constructor(name: string) {
    super({ value: name });
  }

  public toString(): string {
    return this.props.value;
  }

  public static make(name: string): Result<SettlementNameVo> {
    const validProp = Guard.againstInvalidType('name', name, 'string');
    if (!validProp.success) return Result.fail(validProp.error);
    const normalizedName = Normalizer.create(name)
      .removeTags()
      .removeNonAlphanum()
      .trim()
      .toString();

    const validRange = Guard.againstInvalidRange(
      'name',
      normalizedName,
      2,
      +process.env.MAX_SETTLEMENT_NAME_LENGTH
    );
    if (!validRange.success) return Result.fail(validRange.error);

    const value = new SettlementNameVo(normalizedName);

    return Result.ok(value);
  }
}
