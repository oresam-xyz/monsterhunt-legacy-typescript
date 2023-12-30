import { PlatformVo } from '@shared';
import { ValidationException } from '@shared';
import { PlatformTypes } from '@types';
import { expect } from 'chai';

describe('platform vo', () => {
  let platform: PlatformVo;

  it('make a platform vo', () => {
    const created = PlatformVo.make(PlatformTypes.DISCORD);

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(PlatformVo);
    expect(createdValue.value).to.equal(PlatformTypes.DISCORD);

    platform = createdValue;
  });

  it('return the string of the platform', () => {
    const stringValue = platform.toString();

    expect(stringValue === PlatformTypes.DISCORD).to.be.true;
  });

  it('fail to make a platform vo - null', () => {
    const created = PlatformVo.make(null);

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(ValidationException);
  });

  it('fail to make a platform vo - range', () => {
    const created = PlatformVo.make('t');

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(ValidationException);
  });

  it('get a list of supported platforms', () => {
    const supported = PlatformVo.supportedPlatforms();
    const supportedFromEnv = process.env.SUPPORTED_PLATFORMS.split(',');

    expect(supported.length).to.equal(supportedFromEnv.length);
    expect(supported.includes(PlatformTypes.DISCORD)).to.be.true;
  });

  it('fail to make a platform vo - invalid option', () => {
    const created = PlatformVo.make('Slack');

    expect(created.success).to.be.false;
  });
});
