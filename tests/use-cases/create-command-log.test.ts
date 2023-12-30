import {
  IUpdateAccountSettingUseCase,
  AccountDto,
  ICreateAccountUseCase,
  CreateAccountDto,
  UpdateAccountSettingDto,
} from '@account';
import {
  ICreateCommandLogUseCase,
  CreateCommandLogDto,
  CommandLogDto,
} from '@cmd';
import { container, containerTokens } from '@container';
import { IGeneratorPlugin } from '@shared';
import { PlatformTypes } from '@types';
import { expect } from 'chai';

describe('create command log use case', () => {
  const createLog = container.get<ICreateCommandLogUseCase>(
    containerTokens.createCommandLogUseCase
  );
  const updateSetting = container.get<IUpdateAccountSettingUseCase>(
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

  it('create command log - privacy on', async () => {
    const created = await createLog.execute(
      new CreateCommandLogDto(account.id, 'ACCOUNT_COMMAND', 'm!account', 20)
    );

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(CommandLogDto);
    expect(createdValue.usage).to.be.null;
  });

  it('create command log - privacy off', async () => {
    await updateSetting.execute(
      new UpdateAccountSettingDto(account.id, 'general.privacy', false)
    );

    const usage = 'm!character';
    const created = await createLog.execute(
      new CreateCommandLogDto(account.id, 'ACCOUNT_COMMAND', usage, 20)
    );

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(CommandLogDto);
    expect(createdValue.usage).to.equal(usage);
  });

  it('fail to create a command log - null', async () => {
    const created = await createLog.execute(null);

    expect(created.success).to.be.false;
  });

  it('fail to create a command log - invalid id', async () => {
    const created = await createLog.execute(
      new CreateCommandLogDto('69420', 'ACCOUNT_COMMAND', 'm!test', 20)
    );

    expect(created.success).to.be.false;
  });

  it('fail to create a command log - bad time', async () => {
    const created = await createLog.execute(
      new CreateCommandLogDto(account.id, 'ACCOUNT_COMMAND', 'm!test', 0)
    );

    expect(created.success).to.be.false;
  });
});
