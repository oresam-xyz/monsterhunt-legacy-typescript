import { container, containerTokens } from '@container';
import {
  ISettlementRepo,
  SettlementAggregate,
  SettlementNameVo,
} from '@settlement';
import { DiscordIdVo, DateVo, IGeneratorPlugin } from '@shared';
import { expect } from 'chai';

describe('settlement repo', () => {
  const generator = container.get<IGeneratorPlugin>(
    containerTokens.generatorPlugin
  );
  const repo = container.get<ISettlementRepo>(
    containerTokens.mongoSettlementRepo
  );
  let settlement: SettlementAggregate;

  it('create a settlement', async () => {
    const created = SettlementAggregate.make({
      name: SettlementNameVo.make(generator.username()).toValue(),
      discordId: DiscordIdVo.make(generator.discordId()).toValue(),
      createdAt: DateVo.make(new Date()).toValue(),
    });

    expect(created.success).to.be.true;
    const saved = await repo.save(created.toValue());
    expect(saved.success).to.be.true;
    settlement = saved.toValue();
  });

  it('fail to create a settlement - null', async () => {
    const created = await repo.save(null);

    expect(created.success).to.be.false;
  });

  it('find a settlement by service id', async () => {
    const found = await repo.findOne(settlement.id.toString());

    expect(found.success).to.be.true;
    const value = found.toValue();
    expect(value).to.be.instanceOf(SettlementAggregate);
    expect(value.id.equals(settlement.id)).to.be.true;
  });

  it('find a settlement by discord id', async () => {
    const found = await repo.findOne(settlement.discordId.toString());

    expect(found.success).to.be.true;
    const value = found.toValue();
    expect(value).to.be.instanceOf(SettlementAggregate);
    expect(value.discordId.toString()).to.equal(
      settlement.discordId.toString()
    );
  });

  it('fail to find a settlment - invalid id', async () => {
    const found = await repo.findOne('69420');

    expect(found.success).to.be.false;
  });

  it('fail to find a settlment - invalid id', async () => {
    const found = await repo.findOne(null);

    expect(found.success).to.be.false;
  });
});
