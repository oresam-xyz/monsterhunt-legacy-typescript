import {
  IGetAccountUseCase,
  ICreateAccountUseCase,
  IAccountMapper,
  CreateAccountDto,
  AccountDto,
} from '@account';
import { containerTokens } from '@container';
import { ILoggerPlugin, IAuthPlugin, IUseCase } from '@shared';
import { Result } from '@shared';
import { injectable, inject } from 'inversify';
import { AuthenticateAccountDto } from '../dto';

export interface IAuthenticateAccountUseCase
  extends IUseCase<AuthenticateAccountDto, string> {}

@injectable()
export class AuthenticateAccountUseCase implements IAuthenticateAccountUseCase {
  public constructor(
    @inject(containerTokens.getAccountUseCase)
    private readonly _getAccountUseCase: IGetAccountUseCase,

    @inject(containerTokens.createAccountUseCase)
    private readonly _createAccountUseCase: ICreateAccountUseCase,

    @inject(containerTokens.mongoAccountMapper)
    private readonly _accountMapper: IAccountMapper,

    @inject(containerTokens.loggerPlugin)
    private readonly _logger: ILoggerPlugin,

    @inject(containerTokens.authPlugin)
    private readonly _authPlugin: IAuthPlugin
  ) {}

  public async execute(data: AuthenticateAccountDto): Promise<Result<string>> {
    // get the account by the platform id if the user has one
    const account = await this._getAccountUseCase.execute(data?.platformId);
    if (account.success) return this.createToken(account.toValue());

    // make an account if they do not have one
    const created = await this._createAccountUseCase.execute(
      new CreateAccountDto(data?.username, data?.platformId, data?.platform)
    );
    if (created.success) return this.createToken(created.toValue(), true);

    // at this point something will have gone wrong
    // we do not use result combine here because if it gets to this point, something went wrong
    return Result.fail(created?.error ?? account?.error);
  }

  /**
   * Simple method which takes some of the common logic
   * for authentication
   * @param account The account to create a token for
   * @param accountCreation if the account is being created on this sign in
   */
  private async createToken(
    account: AccountDto,
    accountCreation: boolean = false
  ): Promise<Result<string>> {
    // simple info log which identifies that a user has signed in
    this._logger.info(
      `${account.username} signed in on the website ${
        accountCreation ? '(created)' : ''
      }`
    );
    // converts the account to a token dto
    const tokenValue = this._accountMapper.toToken(account);
    // signs the dto to a jwt
    const signed = await this._authPlugin.execute(tokenValue);
    return Result.ok(signed.toValue());
  }
}
