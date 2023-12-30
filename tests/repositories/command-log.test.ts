import {
  ICommandLogRepo,
  CommandLogEntity,
  CommandKeyVo,
  CommandUseResponseVo,
} from '@cmd';
import { container, containerTokens } from '@container';
import { ITimePlugin, DateVo, GameVersionVo } from '@shared';
import { expect } from 'chai';
import { Types } from 'mongoose';

describe('command log repo', () => {
  const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
  const repo = container.get<ICommandLogRepo>(
    containerTokens.mongoCommandLogRepo
  );

  it('create a command log', async () => {
    const log = CommandLogEntity.make({
      accountId: new Types.ObjectId().toString(),
      usedAt: DateVo.make(timePlugin.createDate()).toValue(),
      commandKey: CommandKeyVo.make('ACCOUNT_COMMAND').toValue(),
      usage: 'm!account',
      response: CommandUseResponseVo.make({
        time: 4000,
      }).toValue(),
      gameVersion: GameVersionVo.make().toValue(),
    });

    expect(log.success).to.be.true;
    const created = await repo.save(log.toValue());
    expect(created.success).to.be.true;
  });

  it('fail to create a command log - null', () => {
    const created = CommandLogEntity.make(null);

    expect(created.success).to.be.false;
  });

  it('fail to create a command log - partial data', () => {
    const created = CommandLogEntity.make({
      accountId: '903i2039ir9320ir9023ir',
      usedAt: DateVo.make(timePlugin.createDate()).toValue(),
      commandKey: CommandKeyVo.make('ACCOUNT_COMMAND').toValue(),
      response: null,
      gameVersion: GameVersionVo.make().toValue(),
    });

    expect(created.success).to.be.false;
  });
});
