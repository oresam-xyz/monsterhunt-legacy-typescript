import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { inject, injectable } from 'inversify';
import { AccountDto, IAccountRepo } from '..';

export interface IGetAccountUseCase extends IUseCase<string, AccountDto> {}

@injectable()
export class GetAccountUseCase implements IGetAccountUseCase {
  public constructor(
    @inject(containerTokens.mongoAccountRepo)
    private readonly _accountRepo: IAccountRepo
  ) {}

  public async execute(id: string) {
    const account = await this._accountRepo.findOne(id);
    if (!account.success) return Result.fail(account.error);

    const mappedAccount = AccountDto.to(account.toValue());
    if (!mappedAccount.success) return Result.fail(mappedAccount.error);

    return Result.ok(mappedAccount.toValue());
  }
}
