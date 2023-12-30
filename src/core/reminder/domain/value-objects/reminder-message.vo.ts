import { ValueObject } from '@shared';
import { Guard, Result } from '@shared';

export interface ReminderMessageVoProps {
  message: string;
}

export class ReminderMessageVo extends ValueObject<ReminderMessageVoProps> {
  private constructor(message: string) {
    super({ message });
  }

  get message(): string {
    return this.props.message;
  }

  public toString(): string {
    return this.props.message;
  }

  public static make(message: string): Result<ReminderMessageVo> {
    const isValidType = Guard.againstInvalidType('message', message, 'string');
    if (!isValidType.success) return Result.fail(isValidType.error);

    const isValidRange = Guard.againstInvalidRange('message', message, 3, 100);
    if (!isValidRange.success) return Result.fail(isValidRange.error);

    const value = new ReminderMessageVo(message);

    return Result.ok(value);
  }
}
