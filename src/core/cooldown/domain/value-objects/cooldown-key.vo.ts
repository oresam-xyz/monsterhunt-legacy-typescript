import { ValueObject } from '@shared';
import { Guard, Result } from '@shared';
import { InvalidCooldownKeyException } from '../../exceptions';

export interface CooldownKeyProps {
  key: string;
}

export class CooldownKeyVo extends ValueObject<CooldownKeyProps> {
  private constructor(key: string) {
    super({ key });
  }

  get key(): string {
    return this.props.key;
  }

  public toString(): string {
    return this.props.key;
  }

  public toValue(): string {
    return this.props.key;
  }

  private static isValidKey(key: string): Result<boolean> {
    const match = key?.match(new RegExp(/([A-Z_]+)/, 'g'));
    if (!match) return Result.fail(new InvalidCooldownKeyException());

    return Result.ok(true);
  }

  public static make(key: string): Result<CooldownKeyVo> {
    const validType = Guard.againstInvalidType('key', key, 'string');
    if (!validType.success) return Result.fail(validType.error);

    const validKey = CooldownKeyVo.isValidKey(key);
    if (!validKey.success) return Result.fail(validKey.error);

    const value = new CooldownKeyVo(key);

    return Result.ok(value);
  }
}
