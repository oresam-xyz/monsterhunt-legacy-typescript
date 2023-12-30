import { container, containerTokens } from '@container';
import { IGeneratorPlugin, DiscordIdVo, DateVo } from '@shared';
import { SettlementAggregate, SettlementNameVo } from '@settlement';
import { expect } from 'chai';

describe('settlment aggregate tests', () => {
  const generator = container.get<IGeneratorPlugin>(
    containerTokens.generatorPlugin
  );
  let settlment: SettlementAggregate;

  it('create a settlment', () => {
    const created = SettlementAggregate.make({
      name: SettlementNameVo.make(
        'Catchers and Collectors Anonymous'
      ).toValue(),
      discordId: DiscordIdVo.make(generator.discordId()).toValue(),
      createdAt: DateVo.make(new Date()).toValue(),
    });

    expect(created.success).to.be.true;
    const value = created.toValue();
    expect(value).to.be.instanceOf(SettlementAggregate);
    settlment = value;
  });

  it('fail to create a settlment - null', () => {
    const created = SettlementAggregate.make(null);

    expect(created.success).to.be.false;
  });

  it('fail to create a settlment - partial props', () => {
    const created = SettlementAggregate.make({
      name: null,
      discordId: DiscordIdVo.make(generator.discordId()).toValue(),
      createdAt: DateVo.make(new Date()).toValue(),
    });

    expect(created.success).to.be.false;
  });
});
