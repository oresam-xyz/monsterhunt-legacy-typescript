import { container, containerTokens } from '@container';
import { IGeneratorPlugin } from '@shared';
import { PlatformTypes } from '@types';
import { expect } from 'chai';
import { INetwork } from '@infra';
import supertest from 'supertest';
import { AccountDto } from '@account';
import { ReminderDto } from '@reminder';

describe('reminder controller', () => {
  const network = container.get<INetwork>(containerTokens.network);
  const generator = container.get<IGeneratorPlugin>(
    containerTokens.generatorPlugin
  );
  const request = supertest(network._app);
  let account: AccountDto;
  let reminder: ReminderDto;

  before(async () => {
    const res = await request
      .post('/account')
      .send({
        username: generator.username(),
        discordId: generator.discordId(),
        platform: PlatformTypes.DISCORD,
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
    expect(res.body).to.not.be.empty;
    account = res.body;
  });

  it('create a reminder', async () => {
    const res = await request
      .post('/reminder')
      .send({
        accountId: account.id,
        time: '1d',
        message: 'collect daily reward',
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
    expect(res.body).to.not.be.empty;
    reminder = res.body;
  });

  it('fail to create a reminder - invalid account id', async () => {
    const res = await request
      .post('/reminder')
      .send({
        accountId: '69420',
        time: '1d',
        message: 'collect daily reward',
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to create a reminder - partial dto', async () => {
    const res = await request
      .post('/reminder')
      .send({
        accountId: account.id,
        message: 'collect daily reward',
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to create a reminder - null', async () => {
    const res = await request
      .post('/reminder')
      .send(null)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to create a reminder - invalid time format', async () => {
    const res = await request
      .post('/reminder')
      .send({
        accountId: account.id,
        time: '1j',
        message: 'collect daily reward',
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to create a reminder - short message', async () => {
    const res = await request
      .post('/reminder')
      .send({
        accountId: account.id,
        time: '1d',
        message: 'co',
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to create a reminder - long message', async () => {
    const res = await request
      .post('/reminder')
      .send({
        accountId: account.id,
        time: '1d',
        message:
          'tikwo0e-di-0i0-3i0-i0-2ir0i32rpoj32rj;kjaiojdiowajiadj90awdiwa90di0-i-032op3kjrklaskadkpowakpoawkdawd',
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('list reminders by account', async () => {
    const res = await request
      .get(`/reminder/${account.id}`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
    expect(res.body?.length).to.equal(1);
  });

  it('fail to list reminders by account - invalid account id', async () => {
    const res = await request
      .get(`/reminder/69420`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to delete a reminder - invalid account id', async () => {
    const res = await request
      .delete('/reminder')
      .send({
        accountId: '69420',
        operationId: reminder.operationId,
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to delete a reminder - invalid operation id', async () => {
    const res = await request
      .delete('/reminder')
      .send({
        accountId: account.id,
        operationId: '69420',
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to delete a reminder - null', async () => {
    const res = await request
      .delete('/reminder')
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('delete a reminder', async () => {
    const res = await request
      .delete('/reminder')
      .send({
        accountId: account.id,
        operationId: reminder.operationId,
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
  });
});
