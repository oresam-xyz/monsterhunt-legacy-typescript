import { IUseCase, Result } from '@shared';
import { inject, injectable } from 'inversify';
import { AccountDto, CreateAccountDto } from '../dto';
import { IAccountRepo } from '..';
import { containerTokens } from '@container';
import { CreateActionDto, ICreateActionUseCase } from '@action';
import { IAccountCreateAction } from '../../domain';
import { IGetAccountUseCase } from './get-account.use-case';
import { AccountAlreadyExistsExcpetion } from '../../exceptions';

export interface ICreateAccountUseCase
  extends IUseCase<CreateAccountDto, AccountDto> {}

@injectable()
export class CreateAccountUseCase implements ICreateAccountUseCase {
  public constructor(
    @inject(containerTokens.mongoAccountRepo)
    private readonly _accountRepo: IAccountRepo,

    @inject(containerTokens.createActionUseCase)
    private readonly _createActionUseCase: ICreateActionUseCase<IAccountCreateAction>,

    @inject(containerTokens.getAccountUseCase)
    private readonly _getAccount: IGetAccountUseCase
  ) {}

  public async execute(data: CreateAccountDto): Promise<Result<AccountDto>> {
    // create an entity from the incoming data
    // the data is already validated by the api at this point
    const account = CreateAccountDto.from(data);
    if (!account.success) return Result.fail(account.error);
    const accountValue = account.toValue();

    // check to see if the account already exists
    const exists = await this._getAccount.execute(
      accountValue.discordId.toString()
    );
    if (exists.success) return Result.fail(new AccountAlreadyExistsExcpetion());

    // persist the data
    const persisted = await this._accountRepo.save(accountValue);
    if (!persisted.success) return Result.fail(persisted.error);

    // convert the entity to a dto
    const accountDto = AccountDto.to(accountValue);
    if (!accountDto.success) return Result.fail(accountDto.error);

    // create the account create action
    const creationData: IAccountCreateAction = {
      username: accountValue.props.username.toString(),
    };
    const action = await this._createActionUseCase.execute(
      new CreateActionDto(1, accountValue.id.toString(), null, creationData)
    );
    if (!action.success) return Result.fail(action.error);

    // return a response with the data
    return Result.ok(accountDto.toValue());
  }
}
