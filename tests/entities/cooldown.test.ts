import { CooldownEntity, CooldownKeyVo } from '@cooldown';
import { container, containerTokens } from '@container';
import { ITimePlugin, DateVo } from '@shared';
import { expect } from 'chai';

describe('cooldown aggregate', () => {
  const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
  let cooldown: CooldownEntity;

  it('create a cooldown', () => {
    const created = CooldownEntity.make({
      key: CooldownKeyVo.make('ACCOUNT_COMMAND').toValue(),
      accountId: '893u3029ur390r920ri9032ir',
      lastUsedAt: DateVo.make(timePlugin.createDate()).toValue(),
    });

    expect(created.success).to.be.true;
    const value = created.toValue();
    expect(value).to.be.instanceOf(CooldownEntity);

    cooldown = value;
  });

  it('fail to create a cooldown - null', () => {
    const created = CooldownEntity.make(null);

    expect(created.success).to.be.false;
  });

  it('fail to create a cooldown - partial values', () => {
    const created = CooldownEntity.make({
      key: CooldownKeyVo.make('ACCOUNT_COMMAND').toValue(),
      accountId: null,
      lastUsedAt: DateVo.make(timePlugin.createDate()).toValue(),
    });

    expect(created.success).to.be.false;
  });
});
