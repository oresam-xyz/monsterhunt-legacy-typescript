import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { inject, injectable } from 'inversify';
import { AccountDto } from '../dto';
import { IAccountRepo } from '../interfaces';
import { IGetAccountUseCase } from './get-account.use-case';

export interface IAnonymizeAccountUseCase extends IUseCase<string, boolean> {}

@injectable()
export class AnonymizeAccountUseCase implements IAnonymizeAccountUseCase {
  public constructor(
    @inject(containerTokens.getAccountUseCase)
    private readonly _getAccountUseCase: IGetAccountUseCase,

    @inject(containerTokens.mongoAccountRepo)
    private readonly _accountRepo: IAccountRepo
  ) {}

  public async execute(data?: string): Promise<Result<boolean>> {
    // fetch the account
    const account = await this._getAccountUseCase.execute(data);
    if (!account.success) return Result.fail(account.error);

    // map the account to an entity
    const mapped = AccountDto.from(account.toValue());
    if (!mapped.success) return Result.fail(mapped.error);
    const accountValue = mapped.toValue();

    // anonymiz the account
    const anon = accountValue.anonymizeAccount();
    if (!anon.success) return Result.fail(anon.error);

    // update the account on the db
    const updated = await this._accountRepo.updateOne(accountValue);
    if (!updated.success) return Result.fail(updated.error);

    return Result.ok(true);
  }
}
