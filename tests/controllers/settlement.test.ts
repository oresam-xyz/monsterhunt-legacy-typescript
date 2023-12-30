import { container, containerTokens } from '@container';
import { IGeneratorPlugin } from '@shared';
import { SettlementDto } from '@settlement';
import { expect } from 'chai';
import { INetwork } from '@infra';
import supertest from 'supertest';

describe('account role controller', () => {
  const network = container.get<INetwork>(containerTokens.network);
  const request = supertest(network._app);
  const generator = container.get<IGeneratorPlugin>(
    containerTokens.generatorPlugin
  );
  let settlement: SettlementDto;

  it('create a settlement', async () => {
    const res = await request
      .post('/settlement')
      .send({
        name: generator.username(),
        discordId: generator.discordId(),
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
    settlement = res.body;
  });

  it('fail to create a settlement - no data', async () => {
    const res = await request
      .post('/settlement')
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to create a settlement - partial data', async () => {
    const res = await request
      .post('/settlement')
      .send({
        discordId: generator.discordId(),
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('find a settlement by service id', async () => {
    const res = await request
      .get(`/settlement/${settlement.id}`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
    expect(res.body.id).to.equal(settlement.id);
  });

  it('find a settlement by discord id', async () => {
    const res = await request
      .get(`/settlement/${settlement.discordId}`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
    expect(res.body.discordId).to.equal(settlement.discordId);
  });

  it('fail find a settlement by id - invalid id', async () => {
    const res = await request
      .get(`/settlement/69420`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });
});
