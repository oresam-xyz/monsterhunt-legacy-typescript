import { container, containerTokens } from '@container';
import { IGeneratorPlugin, UniqueEntityId } from '@shared';
import { expect } from 'chai';

describe('generator plugin', () => {
  const generatorPlugin = container.get<IGeneratorPlugin>(
    containerTokens.generatorPlugin
  );

  it('generate a discord id', () => {
    const id = generatorPlugin.discordId();

    expect(id.length).to.equal(18);
    expect(isFinite(+id)).to.be.true;
  });

  it('generate a username', () => {
    const username = generatorPlugin.username();

    expect(username.length).to.be.greaterThanOrEqual(2);
    expect(username.length).to.be.lessThanOrEqual(40);
  });

  it('generate an entity id', () => {
    const id = generatorPlugin.entityId();

    expect(id).to.be.instanceOf(UniqueEntityId);
    const idString = id.toString();
    expect(idString.length).to.be.greaterThanOrEqual(20);
  });

  it('generate a uuid', () => {
    const id = generatorPlugin.uuid();

    expect(id.length).to.be.greaterThanOrEqual(20);
  });
});
