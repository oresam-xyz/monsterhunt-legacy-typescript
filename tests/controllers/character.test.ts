import { AccountDto } from '@account';
import { CharacterDto } from '@character';
import { container, containerTokens } from '@container';
import { IGeneratorPlugin } from '@shared';
import { PlatformTypes } from '@types';
import { expect } from 'chai';
import { INetwork } from '@infra';
import supertest from 'supertest';

describe('character controller', () => {
  const network = container.get<INetwork>(containerTokens.network);
  const request = supertest(network._app);
  //  .set('Authorization', process.env.TEST_AUTH_TOKEN);
  const generator = container.get<IGeneratorPlugin>(
    containerTokens.generatorPlugin
  );
  let account: AccountDto;
  let character: CharacterDto;
  let updateToName = generator.username();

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

  it('create a character', async () => {
    const res = await request
      .post('/character')
      .send({
        name: generator.username(),
        accountId: account.id,
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
    character = res.body;
  });

  it('get a list of characters', async () => {
    const res = await request
      .get(`/account/${account.id}/characters`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
    expect(res.body.length).to.equal(1);
  });

  it('fail to get a list of characters - invalid id', async () => {
    const res = await request
      .get(`/account/69420/characters`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to create a character - no slots', async () => {
    const res = await request
      .post('/character')
      .send({
        name: generator.username(),
        accountId: account.id,
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to create a character - no data', async () => {
    const res = await request
      .post('/character')
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to create a character - partial data', async () => {
    const res = await request
      .post('/character')
      .send({
        accountId: account.id,
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to create a character - invalid id', async () => {
    const res = await request
      .post('/character')
      .send({
        name: generator.username(),
        accountId: '69420',
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('get the created character', async () => {
    const res = await request
      .get(`/character/${character.id}`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
  });

  it('fail to get the created character - invalid id', async () => {
    const res = await request
      .get(`/character/69420`)
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('update the characters name', async () => {
    const res = await request
      .patch('/character/name')
      .send({
        characterId: character.id,
        name: updateToName,
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.true;
  });

  it('fail to update the characters name - already taken', async () => {
    const res = await request
      .patch('/character/name')
      .send({
        characterId: character.id,
        name: updateToName,
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to update the characters name - invalid id', async () => {
    const res = await request
      .patch('/character/name')
      .send({
        characterId: '69420',
        name: updateToName,
      })
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });

  it('fail to update the characters name - no data', async () => {
    const res = await request
      .patch('/character/name')
      .set('Authorization', process.env.TEST_AUTH_TOKEN);

    expect(res.ok).to.be.false;
  });
});
