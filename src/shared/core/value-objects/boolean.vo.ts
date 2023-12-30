import { Guard, Result } from '@shared';
import { ValueObject } from '../base';

interface BooleanVoProps {
  value: boolean;
}

/**
 * A generic value object. This should only be used as a base class.
 * Do not use thie as a property on its own
 */
export class BooleanVo extends ValueObject<BooleanVoProps> {
  public constructor(props: BooleanVoProps) {
    super(props);
  }

  /**
   * @returns 'Yes' if true, and 'No' if false
   */
  public toString(): string {
    return this.props.value ? 'Yes' : 'No';
  }

  /**
   * @returns The boolean value of the object
   */
  public toValue(): boolean {
    return this.props.value;
  }

  /**
   * Sets the value of this boolean to the opposite value.
   * ie, if false it will become true
   */
  public toggle(): boolean {
    this.setValue(!this.props.value);
    return this.props.value;
  }

  /**
   * Set the booleans value
   * @param value The boolean value to set
   */
  public setValue(value: boolean): Result<boolean> {
    const isValid = Guard.againstInvalidType('boolean', value, 'boolean');

    if (!isValid.success) return Result.fail(isValid.error);

    this.props.value = value;

    return Result.ok(value);
  }

  /**
   * Create a new boolean value obejct. Defaults to true
   * @param boolean The boolean to create
   * @returns BooleanVo
   */
  public static make(boolean: boolean = true): Result<BooleanVo> {
    const validType = Guard.againstInvalidType(
      BooleanVo.getName(),
      boolean,
      'boolean'
    );
    if (!validType.success) return Result.fail(validType.error);

    const value = new BooleanVo({
      value: boolean,
    });

    return Result.ok(value);
  }
}
