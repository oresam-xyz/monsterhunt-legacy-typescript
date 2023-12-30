import { ValidationException } from '../exceptions';
import { Result } from './result';

interface IBulkNullGuard {
  name: string;
  arg: any;
  optional?: boolean;
}

interface IBulkTypeGuard extends IBulkNullGuard {
  target: any;
  optional?: boolean;
}

export class Guard {
  /**
   * Ensure that a property is not null or undefined
   * @param name The name of the property
   * @param arg The argument value
   * @returns Result
   */
  public static againstNullOrUndefined(
    name: string,
    arg: any,
    optional?: boolean
  ): Result<boolean> {
    // this has to be like this, otherwise if we check for falsey, values which are meant to
    // be false, will trigger this as a null or undefined value
    if ((arg == null || arg == undefined) && !optional)
      return Result.fail(new ValidationException(`${name} cannot be null`));

    return Result.ok(true);
  }

  /**
   * Ensures that multiple properties are not null or undefined
   * @param data BulkGuards (name, arg)
   * @returns Result
   */
  public static againstNullOrUndefinedBulk(
    data: IBulkNullGuard[]
  ): Result<boolean> {
    const results = data.map(d =>
      Guard.againstNullOrUndefined(d.name, d.arg, d?.optional ?? false)
    );
    const combined = Result.combine(...results);
    if (!combined.success) return Result.fail(combined.error);

    return combined.toValue()[0];
  }

  /**
   * Validates that an argument is of the proper type.
   * Also performs a null check
   * @param name The name of the argument
   * @param value The value of hte argument
   * @param target The target type. e.g., String, Number, Object etc
   * @returns Result
   */
  public static againstInvalidType(
    name: string,
    value: any,
    target: any,
    optional?: boolean
  ): Result<boolean> {
    const isNull = Guard.againstNullOrUndefined(name, value, optional ?? false);
    if (!isNull.success) return isNull;

    // if we are checking primitive types, pass "number", "string" etc
    // otherwise, pass the class declaration like AccountAggregate
    const isValid =
      typeof target === 'string'
        ? typeof value === target
        : value instanceof target;

    // if its not valid and its not optional, fail
    if (!isValid && !optional)
      return Result.fail(
        new ValidationException(
          `${name} must be an instance of ${target}\n received ${value?.constructor.name} instead`
        )
      );

    return Result.ok(true);
  }

  /**
   * Validates that multiple arguments are of the proper type
   * Also performs null check
   * @param data BulkTypeGuards (name, arg, target)
   * @returns Result
   */
  public static againstInvalidTypeBulk(
    data: IBulkTypeGuard[]
  ): Result<boolean> {
    const results = data.map(d =>
      Guard.againstInvalidType(d.name, d.arg, d.target, d?.optional ?? false)
    );
    const result = Result.combine(...results);
    if (!result.success) return Result.fail(result.error);

    return result.toValue()[0];
  }

  /**
   * Validates that a value is within a certain range.
   * Also does a null guard check
   * @param name The name of the property
   * @param value The value to check
   * @param min The minimum range value
   * @param max The maximum range value
   * @returns Result
   */
  public static againstInvalidRange(
    name: string,
    value: any,
    min: number,
    max?: number
  ): Result<boolean> {
    const validValue = Guard.againstNullOrUndefined(name, value);
    if (!validValue.success) return Result.fail(validValue.error);
    const guardMin = min;
    const guardMax = max ?? min; // the max is the min if there is no range

    // build the range message
    const noRange = guardMax === guardMin; // the max and min values are the same
    const rangeMessage = noRange
      ? `${guardMax} in size`
      : `within ${guardMin}-${guardMax}`;
    const rangeError = `${name} must be ${rangeMessage}`;

    if (typeof value === 'number')
      return Result.determine(
        () => value >= guardMin && value <= guardMax,
        rangeError
      );

    return Result.determine(
      () => value?.length >= guardMin && value?.length <= guardMax,
      rangeError
    );
  }

  /**
   * Check that an array of options includes the value.
   * Options must be primitive types only
   * Also performs null check
   * @param name The name of the property
   * @param value The value of the argument
   * @param options The values it can be
   * @returns Result
   */
  public static againstInvalidOptions<T>(
    name: string,
    value: T,
    options: T[]
  ): Result<boolean> {
    const validArg = Guard.againstNullOrUndefined(name, value);
    if (!validArg) return Result.fail(validArg.error);

    if (!options.includes(value))
      return Result.fail(
        new ValidationException(`"${value}" is not a valid option for ${name}`)
      );

    return Result.ok(true);
  }

  /**
   * Ensure that an object has at least one of the specified properties
   * @param obj The object to test against
   * @param properties The list of properties where the object should have at least one of them defined
   */
  public static atleastOneProperty(
    obj: any,
    properties: string[]
  ): Result<boolean> {
    for (const prop of properties) {
      const hasProp = Guard.againstNullOrUndefined(prop, obj[prop]);
      if (hasProp.success) return Result.ok(true);
    }

    return Result.fail(
      new ValidationException(
        `Object must have at least one of ${properties.join(', ')}`
      )
    );
  }
}
