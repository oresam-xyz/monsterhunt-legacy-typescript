import { container, containerTokens } from '@container';
import { IGeneratorPlugin } from '@shared';
import {
  ICreateSettlementUseCase,
  IGetSettlementUseCase,
  SettlementDto,
  CreateSettlementDto,
} from '@settlement';
import { expect } from 'chai';

describe('create settlement use case', () => {
  const createSettlement = container.get<ICreateSettlementUseCase>(
    containerTokens.createSettlementUseCase
  );
  const getSettlement = container.get<IGetSettlementUseCase>(
    containerTokens.getSettlementUseCase
  );
  const generator = container.get<IGeneratorPlugin>(
    containerTokens.generatorPlugin
  );
  let settlement: SettlementDto;

  it('create a settlement', async () => {
    const created = await createSettlement.execute(
      new CreateSettlementDto('CilloNation', generator.discordId())
    );

    expect(created.success).to.be.true;
    const value = created.toValue();
    expect(value).to.be.instanceOf(SettlementDto);
    settlement = value;
  });

  it('fail to create a settlment - null', async () => {
    const created = await createSettlement.execute(null);

    expect(created.success).to.be.false;
  });

  it('fail to create a settlement - invalid name length', async () => {
    const created = await createSettlement.execute(
      new CreateSettlementDto(
        'There are many speculations surrounding the creation of the world Secconia, a planet home to creatures of good and evil and the space in-between, described by some as a cosmic dysfunctional and disastrous mistake, which may not be too far from the truth.',
        generator.discordId()
      )
    );

    expect(created.success).to.be.false;
  });

  it('get a settlement by service id', async () => {
    const found = await getSettlement.execute(settlement.id);

    expect(found.success).to.be.true;
    expect(found.toValue().id).to.equal(settlement.id);
  });

  it('get a settlement by discord id', async () => {
    const found = await getSettlement.execute(settlement.discordId);

    expect(found.success).to.be.true;
    expect(found.toValue().discordId).to.equal(settlement.discordId);
  });

  it('fail to find a settlement - invalid id', async () => {
    const found = await getSettlement.execute('69420');

    expect(found.success).to.be.false;
  });

  it('fail to find a settlement - null', async () => {
    const found = await getSettlement.execute(null);

    expect(found.success).to.be.false;
  });
});
