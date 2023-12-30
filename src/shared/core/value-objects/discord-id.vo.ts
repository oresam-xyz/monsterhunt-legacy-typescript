import {
  FailedToAnonymizeAccountException,
  Guard,
  Result,
  ValidationException,
} from '@shared';
import { ValueObject } from '../base';

interface DiscordIdProps {
  value: string;
}

/**
 * A common discord id value object.
 */
export class DiscordIdVo extends ValueObject<DiscordIdProps> {
  private constructor(props: DiscordIdProps) {
    super(props);
  }

  /**
   * @returns The raw string of this id
   */
  public toString(): string {
    return this.props.value;
  }

  get value(): string {
    return this.props.value;
  }

  /**
   * Set the discord id so that the acount cannot be identified anymore
   * @returns DiscordIdVo
   */
  public setAnonymous(): Result<DiscordIdVo> {
    if (!this.value)
      return Result.fail(
        new FailedToAnonymizeAccountException('DiscordId is already anonymous')
      );

    this.props.value = '';
    return Result.ok(this);
  }

  /**
   * Create a new discord id value object
   * @param id The string id to create
   * @returns DiscordIdVo
   */
  public static make(id: string): Result<DiscordIdVo> {
    const validType = Guard.againstInvalidType(
      DiscordIdVo.getName(),
      id,
      'string'
    );
    if (!validType.success) return Result.fail(validType.error);

    const validRange = Guard.againstInvalidRange(
      DiscordIdVo.getName(),
      id,
      18,
      18
    );
    if (!validRange.success) return Result.fail(validRange.error);

    const isSnowflake = Number.isFinite(+id);
    if (!isSnowflake)
      return Result.fail(
        new ValidationException(`${DiscordIdVo.getName()} must be a snowflake`)
      );

    const value = new DiscordIdVo({
      value: id,
    });

    return Result.ok(value);
  }
}
