import { containerTokens } from '@container';
import {
  IGetDeferredOperationsByAccountAndTypeUseCase,
  GetDeferredOperationByAccountAndTypeDto,
} from '@def-op';
import { IUseCase, Result } from '@shared';
import { injectable, inject } from 'inversify';
import { ReminderDto } from '../dto';

export interface IListRemindersByAccountUseCase
  extends IUseCase<string, ReminderDto[]> {}

@injectable()
export class ListRemindersByAccountUseCase
  implements IListRemindersByAccountUseCase
{
  public constructor(
    @inject(containerTokens.getDeferredOperationsByAccountAndType)
    private readonly _getByAccountAndType: IGetDeferredOperationsByAccountAndTypeUseCase
  ) {}

  public async execute(data?: string): Promise<Result<ReminderDto[]>> {
    const reminderOperations = await this._getByAccountAndType.execute(
      new GetDeferredOperationByAccountAndTypeDto(data, 2)
    );
    if (!reminderOperations.success)
      return Result.fail(reminderOperations.error);

    const mapped = ReminderDto.fromMany(reminderOperations.toValue());
    if (!mapped.success) return Result.fail(mapped.error);

    return Result.ok(mapped.toValue());
  }
}
