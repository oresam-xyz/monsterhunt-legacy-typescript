import { IGetAccountUseCase } from '@account';
import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { injectable, inject } from 'inversify';
import { CharacterDto } from '../dto';
import { ICharacterRepo, ICharacterMapper } from '../interfaces';

export interface IGetAccountCharactersUseCase
  extends IUseCase<string, CharacterDto[]> {}

@injectable()
export class GetAccountCharactersUseCase
  implements IGetAccountCharactersUseCase
{
  public constructor(
    @inject(containerTokens.getAccountUseCase)
    private readonly _getAccount: IGetAccountUseCase,

    @inject(containerTokens.mongoCharacterRepo)
    private readonly _characteRepo: ICharacterRepo
  ) {}

  public async execute(data?: string): Promise<Result<CharacterDto[]>> {
    const account = await this._getAccount.execute(data);
    if (!account.success) return Result.fail(account.error);

    const list = await this._characteRepo.listAllByAccount(data);
    if (!list.success) return Result.fail(list.error);

    const mapped = CharacterDto.toMany(list.toValue());
    if (!mapped.success) return Result.fail(mapped.error);

    return Result.ok(mapped.toValue());
  }
}
