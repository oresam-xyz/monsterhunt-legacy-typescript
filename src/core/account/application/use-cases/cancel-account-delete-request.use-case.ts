import { CreateActionDto, ICreateActionUseCase } from '@action';
import { containerTokens } from '@container';
import { IDeferredOperationRepo } from '@def-op';
import { IUseCase, Result } from '@shared';
import { inject, injectable } from 'inversify';
import { IAccountCreateOperation } from '../../domain';
import { IAccountRepo } from '../interfaces';
import { NoDeleteRequestException } from '../../exceptions';
import { IGetAccountUseCase } from './get-account.use-case';
import { AccountDto } from '../dto';

export interface ICancelAccountDeleteRequestUseCase
  extends IUseCase<string, boolean> {}

@injectable()
export class CancelAccountDeleteRequestUseCase
  implements ICancelAccountDeleteRequestUseCase
{
  public constructor(
    @inject(containerTokens.getAccountUseCase)
    private readonly _getAccountUseCase: IGetAccountUseCase,

    @inject(containerTokens.mongoDeferredOperationRepo)
    private readonly _deferredOperationRepo: IDeferredOperationRepo<any>,

    @inject(containerTokens.mongoAccountRepo)
    private readonly _accountRepo: IAccountRepo,

    @inject(containerTokens.createActionUseCase)
    private readonly _createActionUseCase: ICreateActionUseCase<IAccountCreateOperation>
  ) {}

  public async execute(data?: string): Promise<Result<boolean>> {
    const account = await this._getAccountUseCase.execute(data);
    if (!account.success) return Result.fail(account.error);
    const mapped = AccountDto.from(account.toValue());
    if (!mapped.success) return Result.fail(mapped.error);
    const accountValue = mapped.toValue();

    const operation = await this._deferredOperationRepo.getByAccountAndType(
      data,
      5
    );
    if (!operation.success) return Result.fail(new NoDeleteRequestException());

    accountValue.state.setOpen();
    const updatedAccount = await this._accountRepo.updateOne(accountValue);
    if (!updatedAccount.success) return Result.fail(updatedAccount.error);

    const deleted = await this._deferredOperationRepo.deleteOne(
      operation.toValue().id.toString()
    );
    if (!deleted.success) return Result.fail(deleted.error);

    const action = await this._createActionUseCase.execute(
      new CreateActionDto(4, accountValue.id.toString(), null, {
        username: accountValue.username.toString(),
      })
    );
    if (!action.success) return Result.fail(action.error);

    return Result.ok(true);
  }
}
