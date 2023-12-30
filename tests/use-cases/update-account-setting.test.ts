import {
  IUpdateAccountSettingUseCase,
  AccountDto,
  ICreateAccountUseCase,
  CreateAccountDto,
  UpdateAccountSettingDto,
} from '@account';
import { container, containerTokens } from '@container';
import { IGeneratorPlugin } from '@shared';
import { PlatformTypes } from '@types';
import { expect } from 'chai';

describe('update account seting use case', () => {
  const updateAccountSetting = container.get<IUpdateAccountSettingUseCase>(
    containerTokens.updateAccountSettingUseCase
  );
  const generator = container.get<IGeneratorPlugin>(
    containerTokens.generatorPlugin
  );
  let account: AccountDto;

  before(async () => {
    const createAccount = container.get<ICreateAccountUseCase>(
      containerTokens.createAccountUseCase
    );
    const created = await createAccount.execute(
      new CreateAccountDto(
        generator.username(),
        generator.discordId(),
        PlatformTypes.DISCORD
      )
    );

    expect(created.success).to.be.true;
    account = created.toValue();
  });

  it('update string setting', async () => {
    const updated = await updateAccountSetting.execute(
      new UpdateAccountSettingDto(account.id, 'general.language', 'fr')
    );

    expect(updated.success).to.be.true;
  });

  it('update boolean setting', async () => {
    const updated = await updateAccountSetting.execute(
      new UpdateAccountSettingDto(account.id, 'general.publicProfile', false)
    );

    expect(updated.success).to.be.true;
  });

  it('fail to update setting - account not exist', async () => {
    const updated = await updateAccountSetting.execute(
      new UpdateAccountSettingDto('69420', 'general.language', 'en')
    );

    expect(updated.success).to.be.false;
  });

  it('fail to update account - null', async () => {
    const updated = await updateAccountSetting.execute(null);

    expect(updated.success).to.be.false;
  });

  it('fail to update settings - bad dto', async () => {
    const updated = await updateAccountSetting.execute(
      new UpdateAccountSettingDto(account.id, null, null)
    );

    expect(updated.success).to.be.false;
  });
});
