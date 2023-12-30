import {
  FailedToAnonymizeAccountException,
  Normalizer,
  ValueObject,
} from '@shared';
import { Guard, Result } from '@shared';

export interface UsernameProps {
  value: string;
}

export class UsernameVo extends ValueObject<UsernameProps> {
  private constructor(props: UsernameProps) {
    super(props);
  }

  get value(): string {
    return this.props.value;
  }

  public toString() {
    return this.props.value;
  }

  /**
   * Set this username to a deleted user
   * @returns UsernameVo
   */
  public setDeleted(): Result<UsernameVo> {
    const deletedText = 'Deleted User';
    if (this.value === deletedText)
      return Result.fail(
        new FailedToAnonymizeAccountException('Username is already anonymous')
      );

    this.props.value = deletedText;
    return Result.ok(this);
  }

  public static make(username: string): Result<UsernameVo> {
    const validType = Guard.againstInvalidType('username', username, 'string');
    if (!validType.success) return Result.fail(validType.error);
    const normalizedUsername = Normalizer.create(username)
      .removeTags()
      .removeNonAlphanum()
      .trim()
      .toString();

    // most services have a username range below 32, and discords is 32
    const validRange = Guard.againstInvalidRange(
      'username',
      normalizedUsername,
      2,
      +process.env.MAX_USERNAME_LENGTH
    );
    if (!validRange.success) return Result.fail(validRange.error);

    const value = new UsernameVo({
      value: normalizedUsername,
    });

    return Result.ok(value);
  }
}
