import { container, containerTokens } from '@container';
import { CooldownEntity, CooldownKeyVo, ICooldownRepo } from '@cooldown';
import { DateVo, ITimePlugin } from '@shared';
import { expect } from 'chai';
import { Types } from 'mongoose';

describe('cooldown repo', () => {
  const repo = container.get<ICooldownRepo>(containerTokens.mongoCooldownRepo);
  const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
  const accountId = new Types.ObjectId().toString();
  let cooldown: CooldownEntity;

  it('create a cooldown', async () => {
    const created = CooldownEntity.make({
      key: CooldownKeyVo.make('ACCOUNT_COMMAND').toValue(),
      accountId,
      lastUsedAt: DateVo.make(timePlugin.createDate()).toValue(),
    });

    expect(created.success).to.be.true;
    const saved = await repo.save(created.toValue());
    expect(saved.success).to.be.true;
    cooldown = saved.toValue();
  });

  it('fail to create a cooldown - null', async () => {
    const saved = await repo.save(null);

    expect(saved.success).to.be.false;
  });

  it('list cooldowns by account', async () => {
    const found = await repo.listAllByAccount(accountId);

    expect(found.success).to.be.true;
    expect(found.toValue().length).to.be.greaterThanOrEqual(1);
  });

  it('fail to list cooldowns by account - invalid id', async () => {
    const found = await repo.listAllByAccount('69420');

    expect(found.success).to.be.false;
  });
});
