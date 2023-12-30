import { Guard, Result } from '@shared';
import { ValueObject } from '../base';

export interface DateProps {
  value: Date;
}

/**
 * A common date value obejct. This should only be used as a base class.
 * Do not use thie as a property on its own
 */
export class DateVo extends ValueObject<DateProps> {
  public constructor(value: DateProps) {
    super(value);
  }

  /**
   * @returns An ISO string of this date
   */
  public toString(): string {
    return this.props.value.toISOString();
  }

  /**
   * @returns The raw date value
   */
  public toValue(): Date {
    return this.props.value;
  }

  /**
   * Tuen a date object into a DateVo
   * @param date The date to convert
   * @returns DateVo
   */
  public static make(date: Date): Result<DateVo> {
    const validType = Guard.againstInvalidType(DateVo.getName(), date, Date);
    if (!validType.success) return Result.fail(validType.error);

    const value = new DateVo({
      value: date,
    });

    return Result.ok(value);
  }

  /**
   * @returns The ms value since 1970 of this date
   */
  public getTime(): number {
    return this.props.value.getTime();
  }

  /**
   * Compare this date with another date. Returns
   * true if this date is greater than the compared date
   * @param date The date to comapare
   * @returns boolean
   */
  public isGreaterThan(date: DateVo): boolean {
    return this.getTime() > date.getTime();
  }

  /**
   * Compare this date with another date. Returns
   * true if this date is less than the compared date
   * @param date The date to compare with
   * @returns boolean
   */
  public isLessThan(date: DateVo): boolean {
    return this.getTime() < date.getTime();
  }

  /**
   * @returns The unix stamp of this date
   */
  public getUnix(): number {
    return Math.round(this.getTime() / 1000);
  }
}
