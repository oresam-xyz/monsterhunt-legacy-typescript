import { container, containerTokens } from '@container';
import { expect } from 'chai';
import supertest from 'supertest';
import { PlatformTypes } from '@types';
import { AccountDto } from '@account';
import { IGeneratorPlugin } from '@shared';
import { DeferredOperationModel, INetwork } from '@infra';

describe('account controller', () => {
  const network = container.get<INetwork>(containerTokens.network);
  const generator = container.get<IGeneratorPlugin>(
    containerTokens.generatorPlugin
  );
  const request = supertest(network._app);
  const discordId = generator.discordId();
  let account: AccountDto;

  it('create an account', async () => {
    const res = await request
      .post('/account')
      .send({
        username: generator.username(),
        discordId: discordId,
        platform: PlatformTypes.DISCORD,
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
    expect(res.body).to.not.be.empty;
    account = res.body;
  });

  it('fail to create an account - already exists', async () => {
    const res = await request
      .post('/account')
      .send({
        username: generator.username(),
        discordId: discordId,
        platform: PlatformTypes.DISCORD,
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to create an account - partial dto', async () => {
    const res = await request
      .post('/account')
      .send({
        discordId: generator.discordId(),
        platform: PlatformTypes.DISCORD,
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to create an account - no data', async () => {
    const res = await request
      .post('/account')
      .send({
        discordId: generator.discordId(),
        platform: PlatformTypes.DISCORD,
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('get an account', async () => {
    const res = await request
      .get(`/account/${account.id}`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
    expect(res.body.id).to.equal(account.id);
  });

  it('fail to get an account - invalid id', async () => {
    const res = await request
      .get(`/account/69420`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to get an account - no id', async () => {
    const res = await request
      .get(`/account`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to get current account - is a service', async () => {
    const res = await request
      .get(`/account/me`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
  });

  it('update account setting', async () => {
    const res = await request
      .patch(`/account/setting`)
      .send({
        accountId: account.id,
        identifier: 'general.language',
        value: 'fr',
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
  });

  it('fail to update account setting - invalid account id', async () => {
    const res = await request
      .patch(`/account/setting`)
      .send({
        identifier: 'general.language',
        value: 'en',
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to update account setting - partial dto', async () => {
    const res = await request
      .patch(`/account/setting`)
      .send({
        accountId: account.id,
        value: 'en',
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to update account setting - invalid identifier', async () => {
    const res = await request
      .patch(`/account/setting`)
      .send({
        accountId: account.id,
        identifier: 'generoool.fuckery',
        value: 'fr',
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('request to delete an account', async () => {
    const res = await request
      .delete(`/account/${account.id}`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
  });

  it('fail to request account delete - already has request', async () => {
    const res = await request
      .delete(`/account/${account.id}`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to request account delete - invalid id', async () => {
    const res = await request
      .delete(`/account/69420`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('cancel delete request', async () => {
    const res = await request
      .delete(`/account/${account.id}/cancel`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
  });

  it('fail to cancel delete request - no request', async () => {
    const res = await request
      .delete(`/account/${account.id}/cancel`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to cancel delete request - invalid id', async () => {
    const res = await request
      .delete(`/account/69420/cancel`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('create an account cooldown', async () => {
    const res = await request
      .post('/account/cooldown')
      .send({
        accountId: account.id,
        key: 'ACCOUNT_COMMAND',
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
    expect(res.body).to.not.be.empty;
  });

  it('list account cooldowns', async () => {
    const res = await request
      .get(`/account/${account.id}/cooldown`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
    expect(res.body.length).to.be.greaterThanOrEqual(1);
  });

  it('update an existing account cooldown', async () => {
    const res = await request
      .post('/account/cooldown')
      .send({
        accountId: account.id,
        key: 'ACCOUNT_COMMAND',
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
    expect(res.body).to.not.be.empty;
  });

  it('fail to create an account cooldown - invalid id', async () => {
    const res = await request
      .post('/account/cooldown')
      .send({
        key: 'ACCOUNT_COMMAND',
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to create an account cooldown - no data', async () => {
    const res = await request
      .post('/account/cooldown')
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to create an account cooldown - invalid key', async () => {
    const res = await request
      .post('/account/cooldown')
      .send({
        key: 'account',
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('create an a command log', async () => {
    const res = await request
      .post('/account/command')
      .send({
        accountId: account.id,
        key: 'ACCOUNT_COMMAND',
        usage: 'm!account',
        responseTime: 200,
        responseType: 'Success',
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
    expect(res.body).to.not.be.empty;
  });

  it('fail to create an a command log - invalid id', async () => {
    const res = await request
      .post('/account/command')
      .send({
        accountId: '69420',
        key: 'ACCOUNT_COMMAND',
        usage: 'm!account',
        responseTime: 200,
        responseType: 'Success',
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to create an a command log - no data', async () => {
    const res = await request
      .post('/account/command')
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to create an a command log - partial data', async () => {
    const res = await request
      .post('/account/command')
      .send({
        key: 'ACCOUNT_COMMAND',
        responseTime: 200,
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  after(async () => {
    await DeferredOperationModel.deleteMany({});
  });
});
