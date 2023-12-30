import { Result, TimeVo } from '@shared';
import { ReminderEntity, ReminderMessageVo } from '../../domain';

export class CreateReminderDto {
  public constructor(
    public readonly accountId: string,
    public readonly time: string,
    public readonly message: string
  ) {}

  public static from(data: CreateReminderDto): Result<ReminderEntity> {
    const time = TimeVo.make(data?.time);
    const message = ReminderMessageVo.make(data?.message);

    const combined = Result.combine(time, message);
    if (!combined.success) return Result.fail(combined.error);

    const reminder = ReminderEntity.make({
      accountId: data?.accountId,
      time: time.toValue(),
      message: message.toValue(),
    });
    if (!reminder.success) return Result.fail(reminder.error);

    return Result.ok(reminder.toValue());
  }
}
