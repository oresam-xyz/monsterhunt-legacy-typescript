import { containerTokens } from '@container';
import { IDeleteDeferredOperationUseCase } from '@def-op';
import { IUseCase, Result } from '@shared';
import { inject, injectable } from 'inversify';
import { DeleteReminderDto } from '../dto';
import { ReminderNotFoundException } from '../../exceptions';
import { IListRemindersByAccountUseCase } from './list-reminders-by-account.use-case';

export interface IDeleteReminderUseCase
  extends IUseCase<DeleteReminderDto, boolean> {}

@injectable()
export class DeleteReminderUseCase implements IDeleteReminderUseCase {
  public constructor(
    @inject(containerTokens.listRemindersByAccountUseCase)
    private readonly _listReminders: IListRemindersByAccountUseCase,

    @inject(containerTokens.deleteDeferredOperationUseCase)
    private readonly _deleteDeferredOperation: IDeleteDeferredOperationUseCase
  ) {}

  public async execute(data?: DeleteReminderDto): Promise<Result<boolean>> {
    const reminders = await this._listReminders.execute(data?.accountId);
    if (!reminders.success) return Result.fail(reminders.error);

    const hasReminder = reminders
      .toValue()
      .find(rem => rem.operationId === data?.operationId);
    if (!hasReminder) return Result.fail(new ReminderNotFoundException());

    const deleted = await this._deleteDeferredOperation.execute(
      data?.operationId
    );
    if (!deleted.success) return Result.fail(deleted.error);

    return Result.ok(true);
  }
}
