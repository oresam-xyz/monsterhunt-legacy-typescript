import { container, containerTokens } from '@container';
import { INetwork } from '@infra';
import { expect } from 'chai';
import supertest from 'supertest';

describe('account role controller', () => {
  const network = container.get<INetwork>(containerTokens.network);
  const request = supertest(network._app);

  it('get account role types', async () => {
    const res = await request
      .get('/account/role/type')
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
    expect(res.body?.length).to.be.greaterThanOrEqual(1);
  });

  it('get account action types', async () => {
    const res = await request
      .get('/account/role/action')
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
    expect(res.body?.length).to.be.greaterThanOrEqual(1);
  });
});
