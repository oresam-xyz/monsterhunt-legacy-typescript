import { BooleanVo } from '@shared';
import { expect } from 'chai';

describe('boolean vo', () => {
  let boolean: BooleanVo;

  it('make a boolean', () => {
    const created = BooleanVo.make(false);

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(BooleanVo);
    expect(createdValue.toValue()).to.be.false;

    boolean = createdValue;
  });

  it('make a default boolean', () => {
    const created = BooleanVo.make();

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(BooleanVo);
    expect(createdValue.toValue()).to.be.true;
  });

  it('fail to make a boolean - null', () => {
    const created = BooleanVo.make(null);

    expect(created.success).to.be.false;
  });

  it('toggle the boolean value', () => {
    const result = boolean.toggle();

    expect(result).to.be.true;
    expect(boolean.toValue()).to.be.true;
  });

  it('set the value', () => {
    const update = boolean.setValue(true);

    expect(update.success).to.be.true;
    expect(boolean.toValue()).to.be.true;
  });

  it('fail to set the value - null', () => {
    const update = boolean.setValue(null);

    expect(update.success).to.be.false;
  });
});
