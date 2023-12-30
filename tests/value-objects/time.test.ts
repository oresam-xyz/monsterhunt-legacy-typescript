import { TimeVo } from '@shared';
import { expect } from 'chai';

describe('time vo tests', () => {
  it('make a time vo', () => {
    const created = TimeVo.make('2d3h');

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue.toValue()).to.equal(183600000);
  });

  it('make a time vo with spacing', () => {
    const created = TimeVo.make('5d 22h');

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue.toValue()).to.equal(511200000);
  });

  it('make a time vo with a mixed order', () => {
    const created = TimeVo.make('22h 5d');

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue.toValue()).to.equal(511200000);
  });

  it('fail to make a time vo - null', () => {
    const created = TimeVo.make(null);

    expect(created.success).to.be.false;
  });

  it('fail to make a time vo - invalid string', () => {
    const created = TimeVo.make('23j');

    expect(created.success).to.be.false;
  });
});
