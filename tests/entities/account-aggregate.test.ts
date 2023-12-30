import {
  AccountAggregate,
  UsernameVo,
  AccountSettingsVo,
  AccountStateVo,
  AccountRoleVo,
  CharacterSlotEntity,
  AccountStateType,
} from '@account';
import {
  DiscordIdVo,
  PlatformVo,
  GameVersionVo,
  DateVo,
  BooleanVo,
  FailedToAnonymizeAccountException,
} from '@shared';
import { PlatformTypes } from '@types';
import { expect } from 'chai';

describe('account aggregate', () => {
  let account: AccountAggregate;

  it('make an account', () => {
    const created = AccountAggregate.make({
      username: UsernameVo.make('HurricaneDancer').toValue(),
      discordId: DiscordIdVo.make('135810783484444672').toValue(),
      signupPlatform: PlatformVo.make(PlatformTypes.DISCORD).toValue(),
      signupVersion: GameVersionVo.make().toValue(),
      createdAt: DateVo.make(new Date()).toValue(),
      settings: AccountSettingsVo.make().toValue(),
      state: AccountStateVo.make().toValue(),
      roles: [
        AccountRoleVo.make({
          typeId: 1,
          givenAt: DateVo.make(new Date()).toValue(),
          givenBy: null,
        }).toValue(),
      ],
      slots: [
        CharacterSlotEntity.make({
          createdAt: DateVo.make(new Date()).toValue(),
          active: BooleanVo.make().toValue(),
        }).toValue(),
      ],
    });

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(AccountAggregate);

    account = createdValue;
  });

  it('fail to make an account - null', () => {
    const created = AccountAggregate.make(null);

    expect(created.success).to.be.false;
  });

  it('anonymize the account', () => {
    const anon = account.anonymizeAccount();

    expect(anon.success).to.be.true;
    expect(account.username.toString()).to.equal('Deleted User');
    expect(account.deletedAt).to.not.be.null;
    expect(account.settings.publicProfile.raw).to.be.false;
    expect(account.roles.length).to.equal(0);
    expect(account.state.raw).to.equal(AccountStateType.CLOSED);
  });

  it('fail to anonymize - already anonymous', () => {
    const anon = account.anonymizeAccount();

    expect(anon.success).to.be.false;
    expect(anon.error).to.be.instanceOf(FailedToAnonymizeAccountException);
  });
});
