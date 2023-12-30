import { containerTokens } from '@container';
import { ITimePlugin, IUseCase } from '@shared';
import {
  ICreateDeferredOperationUseCase,
  CreateDeferredOperationDto,
} from '@def-op';
import { Result, Guard } from '@shared';
import { injectable, inject } from 'inversify';
import { IGetAccountUseCase } from 'src/core/account/application';
import { ICreateReminderOperation } from '../../domain';
import { CreateReminderDto, ReminderDto } from '../dto';
import { MaxActiveRemindersException } from '../../exceptions';
import { IListRemindersByAccountUseCase } from './list-reminders-by-account.use-case';

export interface ICreateReminderUseCase
  extends IUseCase<CreateReminderDto, ReminderDto> {}

@injectable()
export class CreateReminderUseCase implements ICreateReminderUseCase {
  public constructor(
    @inject(containerTokens.createDeferredOperationUseCase)
    private readonly _createDefOpUseCase: ICreateDeferredOperationUseCase<ICreateReminderOperation>,

    @inject(containerTokens.timePlugin)
    private readonly _timePlugin: ITimePlugin,

    @inject(containerTokens.getAccountUseCase)
    private readonly _getAccountUseCase: IGetAccountUseCase,

    @inject(containerTokens.listRemindersByAccountUseCase)
    private readonly _listReminders: IListRemindersByAccountUseCase
  ) {}

  public async execute(data?: CreateReminderDto): Promise<Result<ReminderDto>> {
    const account = await this._getAccountUseCase.execute(data?.accountId);
    if (!account.success) return Result.fail(account.error);

    const reminders = await this._listReminders.execute(data.accountId);
    if (!reminders.success) return Result.fail(reminders.error);

    const nextNumberOfReminders = reminders.toValue().length++;
    if (nextNumberOfReminders > +process.env.MAX_ACTIVE_REMINDERS)
      return Result.fail(new MaxActiveRemindersException());

    const reminder = CreateReminderDto.from(data);
    if (!reminder.success) return Result.fail(reminder.error);
    const reminderValue = reminder.toValue();

    // restrict the time range for the reminder (1m-14d)
    const validTime = Guard.againstInvalidRange(
      'time',
      reminderValue.time.toValue(),
      60000, //1m
      1209600000 //14d
    );
    if (!validTime.success) return Result.fail(validTime.error);

    const reminderOperation = await this._createDefOpUseCase.execute(
      new CreateDeferredOperationDto(
        2,
        reminderValue.accountId,
        { message: reminderValue.message.toString() },
        this._timePlugin.createFutureDate(reminderValue.time.toValue())
      )
    );
    if (!reminderOperation.success) return Result.fail(reminderOperation.error);

    const mapped = ReminderDto.from(reminderOperation.toValue());
    if (!mapped.success) return Result.fail(mapped.error);

    return Result.ok(mapped.toValue());
  }
}
