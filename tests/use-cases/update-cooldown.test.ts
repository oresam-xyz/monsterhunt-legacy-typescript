import { AccountDto, ICreateAccountUseCase, CreateAccountDto } from '@account';
import { container, containerTokens } from '@container';
import {
  IUpdateCooldownUseCase,
  IGetAccountCooldownsUseCase,
  CreateOrUpdateCooldownDto,
  CooldownDto,
} from '@cooldown';
import { CooldownModel } from '@infra';
import { ITimePlugin, IGeneratorPlugin } from '@shared';
import { PlatformTypes } from '@types';
import { expect } from 'chai';

describe('update cooldown use case', () => {
  const createCooldown = container.get<IUpdateCooldownUseCase>(
    containerTokens.updateCooldownUseCase
  );
  const getCooldowns = container.get<IGetAccountCooldownsUseCase>(
    containerTokens.getAccountCooldownsUseCase
  );
  const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
  let account: AccountDto;

  before(async () => {
    const createdAcc = container.get<ICreateAccountUseCase>(
      containerTokens.createAccountUseCase
    );
    const generator = container.get<IGeneratorPlugin>(
      containerTokens.generatorPlugin
    );

    const created = await createdAcc.execute(
      new CreateAccountDto(
        generator.username(),
        generator.discordId(),
        PlatformTypes.DISCORD
      )
    );
    expect(created.success).to.be.true;

    account = created.toValue();
  });

  it('create a cooldown', async () => {
    const created = await createCooldown.execute(
      new CreateOrUpdateCooldownDto(account.id, 'ACCOUNT_COMMAND')
    );

    expect(created.success).to.be.true;
    expect(created.toValue()).to.be.instanceOf(CooldownDto);
  });

  it('update the cooldown', async () => {
    timePlugin.setOffset(20000);
    const created = await createCooldown.execute(
      new CreateOrUpdateCooldownDto(account.id, 'ACCOUNT_COMMAND')
    );

    expect(created.success).to.be.true;
    timePlugin.resetOffset();
  });

  it('fail to create cooldown - invalid id', async () => {
    const created = await createCooldown.execute(
      new CreateOrUpdateCooldownDto('69420', 'ACCOUNT_COMMAND')
    );

    expect(created.success).to.be.false;
  });

  it('fail to create cooldown - null', async () => {
    const created = await createCooldown.execute(null);

    expect(created.success).to.be.false;
  });

  it('list account cooldowns', async () => {
    const found = await getCooldowns.execute(account.id);

    expect(found.success).to.be.true;
    expect(found.toValue().length).to.be.greaterThanOrEqual(1);
  });

  it('fail to list account cooldowns - invalid id', async () => {
    const found = await getCooldowns.execute('69420');

    expect(found.success).to.be.false;
  });

  it('fail to list account cooldowns - null', async () => {
    const found = await getCooldowns.execute(null);

    expect(found.success).to.be.false;
  });

  after(async () => {
    await CooldownModel.deleteMany({});
  });
});
