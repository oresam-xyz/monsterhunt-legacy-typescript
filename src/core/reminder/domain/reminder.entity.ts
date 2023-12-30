import { TimeVo, Entity } from '@shared';
import { Guard, Result } from '@shared';
import { ReminderMessageVo } from './value-objects';

export interface ReminderProps {
  accountId: string;
  time: TimeVo;
  message: ReminderMessageVo;
}

export class ReminderEntity extends Entity<ReminderProps> {
  private constructor(props: ReminderProps) {
    super(props);
  }

  get accountId(): string {
    return this.props.accountId;
  }

  get time(): TimeVo {
    return this.props.time;
  }

  get message(): ReminderMessageVo {
    return this.props.message;
  }

  public toString(): string {
    return this.props.message.toString();
  }

  public static make(props: ReminderProps): Result<ReminderEntity> {
    const validProps = Guard.againstInvalidTypeBulk([
      { name: 'accountId', arg: props?.accountId, target: 'string' },
      { name: 'time', arg: props?.time, target: TimeVo },
      { name: 'message', arg: props?.message, target: ReminderMessageVo },
    ]);
    if (!validProps.success) return Result.fail(validProps.error);

    const value = new ReminderEntity(props);

    return Result.ok(value);
  }
}
