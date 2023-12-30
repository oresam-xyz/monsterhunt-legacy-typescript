import { CreateActionDto, ICreateActionUseCase } from '@action';
import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { inject, injectable } from 'inversify';
import { ISettingUpdateAction } from '../../domain';
import { AccountDto, UpdateAccountSettingDto } from '../dto';
import { IAccountMapper, IAccountRepo } from '../interfaces';
import { IGetAccountUseCase } from './get-account.use-case';

export interface IUpdateAccountSettingUseCase
  extends IUseCase<UpdateAccountSettingDto, null> {}

@injectable()
export class UpdateAccountSettingsUseCase
  implements IUpdateAccountSettingUseCase
{
  public constructor(
    @inject(containerTokens.getAccountUseCase)
    private readonly _getAccountUseCase: IGetAccountUseCase,

    @inject(containerTokens.mongoAccountRepo)
    private readonly _accountRepo: IAccountRepo,

    @inject(containerTokens.createActionUseCase)
    private readonly _createActionUseCase: ICreateActionUseCase<ISettingUpdateAction>
  ) {}

  public async execute(data?: UpdateAccountSettingDto): Promise<Result<null>> {
    const accountId = data?.accountId ?? '';
    const account = await this._getAccountUseCase.execute(accountId);
    if (!account.success) return Result.fail(account.error);
    const accountValue = account.toValue();

    const accountEntity = AccountDto.from(accountValue);
    if (!accountEntity.success) return Result.fail(accountEntity.error);
    const accountEntityValue = accountEntity.toValue();

    const updatedSetting = accountEntityValue.settings.update(
      data.identifier,
      data.value
    );
    if (!updatedSetting.success) return Result.fail(updatedSetting.error);

    const updateResult = await this._accountRepo.updateOne(accountEntityValue);
    if (!updateResult.success) return Result.fail(updateResult.error);

    await this._createActionUseCase.execute(
      new CreateActionDto(2, accountEntityValue.id.toString(), null, {
        username: accountEntityValue.username.toString(),
        identifier: data.identifier,
        value: data.value,
      })
    );

    return Result.ok(null);
  }
}
