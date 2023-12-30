import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { inject, injectable } from 'inversify';
import { IGetAccountUseCase } from '@account';
import { CooldownDto } from '../dtos';
import { ICooldownRepo } from '../interfaces';

export interface IGetAccountCooldownsUseCase
  extends IUseCase<string, CooldownDto[]> {}

@injectable()
export class GetAccountCooldownsUseCase implements IGetAccountCooldownsUseCase {
  public constructor(
    @inject(containerTokens.getAccountUseCase)
    private readonly _getAccountUseCase: IGetAccountUseCase,

    @inject(containerTokens.mongoCooldownRepo)
    private readonly _cooldownRepo: ICooldownRepo
  ) {}

  public async execute(data?: string): Promise<Result<CooldownDto[]>> {
    const account = await this._getAccountUseCase.execute(data);
    if (!account.success) return Result.fail(account.error);

    const results = await this._cooldownRepo.listAllByAccount(data);
    if (!results.success) return Result.fail(results.error);

    const mapped = CooldownDto.toMany(results.toValue());
    if (!mapped.success) return Result.fail(mapped.error);

    return Result.ok(mapped.toValue());
  }
}
