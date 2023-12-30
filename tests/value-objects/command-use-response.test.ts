import { CommandUseResponseVo } from '@cmd';
import { expect } from 'chai';

describe('command use response vo', () => {
  it('make a response with error', () => {
    const created = CommandUseResponseVo.make({
      error: "Cannot read property 'yourmom' of undefined",
      time: 2000,
    });

    expect(created.success).to.be.true;
    const value = created.toValue();
    expect(value).to.be.instanceOf(CommandUseResponseVo);
    expect(value.result).to.equal(0);
  });

  it('make a response without error', () => {
    const created = CommandUseResponseVo.make({
      time: 2000,
    });

    expect(created.success).to.be.true;
    const value = created.toValue();
    expect(value).to.be.instanceOf(CommandUseResponseVo);
    expect(value.result).to.equal(1);
  });

  it('fail to make a response - invalid time range', () => {
    const created = CommandUseResponseVo.make({
      error: "Cannot read property 'yourmom' of undefined",
      time: 2000001,
    });

    expect(created.success).to.be.false;
  });

  it('fail to make a response - null', () => {
    const created = CommandUseResponseVo.make(null);

    expect(created.success).to.be.false;
  });
});
