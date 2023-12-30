import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { inject, injectable } from 'inversify';
import { AccountRoleActionDto, IAccountRoleActionRepo } from '..';

export interface IGetAccountRoleActionUseCase
  extends IUseCase<null, AccountRoleActionDto[]> {}

@injectable()
export class GetAccountRoleActionUseCase
  implements IGetAccountRoleActionUseCase
{
  public constructor(
    @inject(containerTokens.mongoAccountRoleActionRepo)
    private readonly _accountRoleActionRepo: IAccountRoleActionRepo
  ) {}

  public async execute() {
    const data = await this._accountRoleActionRepo.listAll();
    if (!data.success) return Result.fail(data.error);

    const mapped = AccountRoleActionDto.toMany(data.toValue());
    if (!mapped.success) return Result.fail(mapped.error);

    return Result.ok(mapped.toValue());
  }
}
