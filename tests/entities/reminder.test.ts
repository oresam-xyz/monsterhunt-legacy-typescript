import { ReminderEntity, ReminderMessageVo } from '@reminder';
import { TimeVo } from '@shared';
import { expect } from 'chai';

describe('reminder aggregate test', () => {
  it('create a reminder', () => {
    const created = ReminderEntity.make({
      accountId: '9203i9023ir9032ri9023ri32',
      time: TimeVo.make('1d').toValue(),
      message: ReminderMessageVo.make('collect daily').toValue(),
    });

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(ReminderEntity);
  });

  it('fail to create a reminder - null', () => {
    const created = ReminderEntity.make(null);

    expect(created.success).to.be.false;
  });
});
