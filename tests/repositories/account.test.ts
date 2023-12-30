import {
  IAccountRepo,
  AccountAggregate,
  UsernameVo,
  AccountSettingsVo,
  AccountStateVo,
  AccountStateType,
  AccountRoleVo,
  CharacterSlotEntity,
} from '@account';
import { container, containerTokens } from '@container';
import {
  IGeneratorPlugin,
  ITimePlugin,
  DiscordIdVo,
  PlatformVo,
  GameVersionVo,
  DateVo,
  BooleanVo,
} from '@shared';
import { PlatformTypes } from '@types';
import { expect } from 'chai';

describe('account repo', () => {
  const repo = container.get<IAccountRepo>(containerTokens.mongoAccountRepo);
  const generator = container.get<IGeneratorPlugin>(
    containerTokens.generatorPlugin
  );
  const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
  let account: AccountAggregate;

  it('create an account', async () => {
    const acc = AccountAggregate.make({
      username: UsernameVo.make(generator.username()).toValue(),
      discordId: DiscordIdVo.make(generator.discordId()).toValue(),
      signupPlatform: PlatformVo.make(PlatformTypes.DISCORD).toValue(),
      signupVersion: GameVersionVo.make().toValue(),
      createdAt: DateVo.make(timePlugin.createDate()).toValue(),
      settings: AccountSettingsVo.make().toValue(),
      state: AccountStateVo.make(AccountStateType.OPEN).toValue(),
      roles: [AccountRoleVo.make().toValue()],
      slots: [
        CharacterSlotEntity.make({
          active: BooleanVo.make().toValue(),
          createdAt: DateVo.make(timePlugin.createDate()).toValue(),
        }).toValue(),
      ],
    });

    expect(acc.success).to.be.true;
    const accValue = acc.toValue();
    expect(accValue).to.be.instanceOf(AccountAggregate);

    const saved = await repo.save(accValue);
    expect(saved.success).to.be.true;
    account = accValue;
  });

  it('fail to create an account - null', async () => {
    const created = await repo.save(null);

    expect(created.success).to.be.false;
  });

  it('find an account by service id', async () => {
    const found = await repo.findOne(account.id.toString());

    expect(found.success).to.be.true;
  });

  it('find an account by discord id', async () => {
    const found = await repo.findOne(account.discordId.toString());

    expect(found.success).to.be.true;
  });

  it('fail to find an account - invalid id', async () => {
    const found = await repo.findOne('69420');

    expect(found.success).to.be.false;
  });

  it('fail to find an account - null', async () => {
    const found = await repo.findOne(null);

    expect(found.success).to.be.false;
  });

  it('update an account', async () => {
    account.settings.update('general.language', 'fr');
    const updated = await repo.updateOne(account);

    expect(updated.success).to.be.true;
  });

  it('fail to update an account - null', async () => {
    const updated = await repo.updateOne(null);

    expect(updated.success).to.be.false;
  });
});
