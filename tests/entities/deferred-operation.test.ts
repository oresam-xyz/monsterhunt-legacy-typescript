import { DateVo } from '@shared';
import { DeferredOperationEntity, DeferredOperationTypeEntity } from '@def-op';
import { ValidationException } from '@shared';
import { expect } from 'chai';

interface ITestData {
  testing: string;
}

describe('deferred operation aggregate', () => {
  let operation: DeferredOperationEntity<ITestData>;
  let operationType: DeferredOperationTypeEntity;

  it('make an operation', () => {
    const created = DeferredOperationEntity.make({
      typeId: 1,
      accountId: '38u89u92ru8239ru2938ru',
      data: {
        testing: 'testing',
      },
      startedAt: DateVo.make(new Date()).toValue(),
      completesAt: DateVo.make(new Date()).toValue(),
    });

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(DeferredOperationEntity);

    operation = createdValue;
  });

  it('set type for operation', () => {
    const created = DeferredOperationTypeEntity.make({
      typeId: 1,
      name: 'Test Event',
      event: 'testEvent',
    });

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(DeferredOperationTypeEntity);

    operation.setType(createdValue);
    operationType = createdValue;
  });

  it('fail to make a type - null', () => {
    const created = DeferredOperationTypeEntity.make(null);

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(ValidationException);
  });

  it('update data for operation', () => {
    const updated = operation.updateData({
      testing: 'another test',
    });

    expect(updated.success).to.be.true;
    expect(operation.data.testing).to.equal('another test');
  });

  it('fail to udpate data - null', () => {
    const updated = operation.updateData(null);

    expect(updated.success).to.be.false;
    expect(updated.error).to.be.instanceOf(ValidationException);
  });
});
