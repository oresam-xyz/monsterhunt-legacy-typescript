import { ValueObject } from '@shared';
import { Guard, Result } from '@shared';
import { InvalidCommandKeyException } from '../../exceptions';

export interface CommandKeyProps {
  key: string;
}

export class CommandKeyVo extends ValueObject<CommandKeyProps> {
  private constructor(key: string) {
    super({ key });
  }

  get key(): string {
    return this.props.key;
  }

  public toString(): string {
    return this.props.key;
  }

  /**
   * Validates that the command key follows the correct structure
   * @param key The key to validate
   * @returns boolean
   */
  private static isValidKey(key: string): Result<boolean> {
    const match = key?.match(new RegExp(/([A-Z_]+)/, 'g'));
    if (!match)
      return Result.fail(
        new InvalidCommandKeyException(
          'The key does not follow the correct format'
        )
      );

    if (!key.includes('COMMAND'))
      return Result.fail(
        new InvalidCommandKeyException(
          "Command use must contain at least the main 'Command' identifier"
        )
      );

    return Result.ok(true);
  }

  public static make(key: string): Result<CommandKeyVo> {
    // key must be a string
    const validInput = Guard.againstInvalidType('key', key, 'string');
    if (!validInput.success) return Result.fail(validInput.error);

    // check that key follows format
    const validKey = CommandKeyVo.isValidKey(key);
    if (!validKey.success) return Result.fail(validKey.error);

    const value = new CommandKeyVo(key);

    return Result.ok(value);
  }
}
