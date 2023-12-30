import { DeferredOperationModel } from '@infra';
import { ReminderMessageVo } from '@reminder';
import { expect } from 'chai';

describe('reminder message', () => {
  it('make a reminder message', () => {
    const created = ReminderMessageVo.make('collect daily');

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(ReminderMessageVo);
    expect(createdValue.toString()).to.equal('collect daily');
  });

  it('fail to make a reminder message - low range', () => {
    const created = ReminderMessageVo.make('t');

    expect(created.success).to.be.false;
  });

  it('fail to make a reminder message - high range', () => {
    const created = ReminderMessageVo.make(
      'tikwo0e-di-0i0-3i0-i0-2ir0i32rpoj32rj;kjaiojdiowajiadj90awdiwa90di0-i-032op3kjrklaskadkpowakpoawkdawd'
    );

    expect(created.success).to.be.false;
  });

  it('fail to make a reminder message - null', () => {
    const created = ReminderMessageVo.make(null);

    expect(created.success).to.be.false;
  });

  after(async () => {
    await DeferredOperationModel.deleteMany({});
  });
});
