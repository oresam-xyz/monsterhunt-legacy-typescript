import { DateVo } from '@shared';
import { expect } from 'chai';

describe('date vo', () => {
  it('make a date vo', () => {
    const created = DateVo.make(new Date());

    expect(created.success).to.be.true;
    expect(created.toValue()).to.be.instanceOf(DateVo);
  });

  it('convert date to string', () => {
    const now = new Date();
    const created = DateVo.make(now);

    expect(created.success).to.be.true;
    expect(created.toValue().toString()).to.equal(now.toISOString());
  });
});
