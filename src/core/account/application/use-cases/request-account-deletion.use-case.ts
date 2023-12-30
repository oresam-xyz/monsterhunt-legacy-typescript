import { CreateActionDto, ICreateActionUseCase } from '@action';
import { containerTokens } from '@container';
import { ITimePlugin, IUseCase } from '@shared';
import {
  CreateDeferredOperationDto,
  ICreateDeferredOperationUseCase,
  IDeferredOperationRepo,
} from '@def-op';
import { Result } from '@shared';
import { inject, injectable } from 'inversify';
import { IAccountCreateOperation } from '../../domain';
import { IAccountMapper, IAccountRepo } from '../interfaces';
import { AlreadyRequestedAccountDeletionException } from '../../exceptions';
import { IGetAccountUseCase } from './get-account.use-case';
import { AccountDto } from '../dto';

export interface IRequestAccountDeletionUseCase
  extends IUseCase<string, boolean> {}

@injectable()
export class RequestAccountDeletionUseCase
  implements IRequestAccountDeletionUseCase
{
  public constructor(
    @inject(containerTokens.getAccountUseCase)
    private readonly _getAccountUseCase: IGetAccountUseCase,

    @inject(containerTokens.createDeferredOperationUseCase)
    private readonly _createDeferredOperationUseCase: ICreateDeferredOperationUseCase<any>,

    @inject(containerTokens.mongoDeferredOperationRepo)
    private readonly _deferredOperationRepo: IDeferredOperationRepo<any>,

    @inject(containerTokens.timePlugin)
    private readonly _timePlugin: ITimePlugin,

    @inject(containerTokens.createActionUseCase)
    private readonly _createActionUseCase: ICreateActionUseCase<IAccountCreateOperation>,

    @inject(containerTokens.mongoAccountRepo)
    private readonly _accountRepo: IAccountRepo
  ) {}

  public async execute(data?: string): Promise<Result<boolean>> {
    // find the account to delete
    const account = await this._getAccountUseCase.execute(data);
    if (!account.success) return Result.fail(account.error);
    const mapped = AccountDto.from(account.toValue());
    if (!mapped.success) return Result.fail(mapped.error);
    const accountValue = mapped.toValue();

    // check if they do not already have a delete request
    const hasRequest = await this._deferredOperationRepo.getByAccountAndType(
      data,
      5
    );
    if (hasRequest.success)
      return Result.fail(new AlreadyRequestedAccountDeletionException());

    // update the account to be in a closing state
    accountValue.state.setClosing();
    const updatedAccount = await this._accountRepo.updateOne(accountValue);
    if (!updatedAccount.success) return Result.fail(updatedAccount.error);

    // create a deletion request
    const operation = await this._createDeferredOperationUseCase.execute(
      new CreateDeferredOperationDto(
        5,
        data,
        {},
        this._timePlugin.createFutureDate(
          +process.env.REQUEST_DELETE_ACCOUNT_TIME
        )
      )
    );
    if (!operation.success) return Result.fail(operation.error);

    // create an action
    const action = await this._createActionUseCase.execute(
      new CreateActionDto(3, accountValue.id.toString(), null, {
        username: accountValue.username.toString(),
      })
    );
    if (!action.success) return Result.fail(action.error);

    // return response
    return Result.ok(true);
  }
}
