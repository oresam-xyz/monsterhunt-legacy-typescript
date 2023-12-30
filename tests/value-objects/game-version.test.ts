import { GameVersionVo, FailedToCreateGameVersionException } from '@shared';
import { expect } from 'chai';

describe('game version vo', () => {
  let version: GameVersionVo;

  it('make a default version', () => {
    const created = GameVersionVo.make();

    expect(created.success).to.be.true;
    expect(created);
    const versionValue = created.toValue();
    expect(versionValue.number).to.equal(process.env.GAME_VERSION);
    version = versionValue;
  });

  it('convert the version to a human string', () => {
    const converted = version.toString();

    expect(converted).to.equal(`v${process.env.GAME_VERSION}`);
  });

  it('make a default version with null', () => {
    const created = GameVersionVo.make(null);

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue.number).to.equal(process.env.GAME_VERSION);
  });

  it('fail to make a game version - not semver', () => {
    const created = GameVersionVo.make('1.0');

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(FailedToCreateGameVersionException);
  });
});
