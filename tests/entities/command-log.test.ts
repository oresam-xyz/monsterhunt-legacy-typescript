import { CommandLogEntity, CommandKeyVo, CommandUseResponseVo } from '@cmd';
import { container, containerTokens } from '@container';
import { ITimePlugin, DateVo, GameVersionVo } from '@shared';
import { expect } from 'chai';

describe('command log aggregate', () => {
  const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
  let log: CommandLogEntity;

  it('create a command log', () => {
    const created = CommandLogEntity.make({
      accountId: '903i2039ir9320ir9023ir',
      usedAt: DateVo.make(timePlugin.createDate()).toValue(),
      commandKey: CommandKeyVo.make('ACCOUNT_COMMAND').toValue(),
      response: CommandUseResponseVo.make({
        time: 4000,
      }).toValue(),
      gameVersion: GameVersionVo.make().toValue(),
    });

    expect(created.success).to.be.true;
    const value = created.toValue();
    expect(value).to.be.instanceOf(CommandLogEntity);

    log = value;
  });

  it('fail to make a command log - null', () => {
    const created = CommandLogEntity.make(null);

    expect(created.success).to.be.false;
  });

  it('fail to make a command log - partial data', () => {
    const created = CommandLogEntity.make({
      accountId: '903i2039ir9320ir9023ir',
      usedAt: DateVo.make(timePlugin.createDate()).toValue(),
      commandKey: null,
      response: CommandUseResponseVo.make({
        time: 4000,
      }).toValue(),
      gameVersion: GameVersionVo.make().toValue(),
    });

    expect(created.success).to.be.false;
  });
});
