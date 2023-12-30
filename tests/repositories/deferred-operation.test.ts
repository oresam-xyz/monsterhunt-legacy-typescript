import { container, containerTokens } from '@container';
import { ITimePlugin, DateVo } from '@shared';
import {
  IDeferredOperationRepo,
  IDeferredOperationTypeRepo,
  DeferredOperationEntity,
  DeferredOperationTypeEntity,
  FailedToCreateOperationException,
  OperationNotFoundException,
  OperationTypeNotFoundException,
} from '@def-op';
import { expect } from 'chai';
import { Types } from 'mongoose';
import { DeferredOperationModel } from '@infra';

interface ITestData {
  test: string;
}

describe('deferred operation repo', () => {
  const defOpRepo = container.get<IDeferredOperationRepo<ITestData>>(
    containerTokens.mongoDeferredOperationRepo
  );
  const opTypeRepo = container.get<IDeferredOperationTypeRepo>(
    containerTokens.mongoDeferredOperationTypeRepo
  );
  const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
  let operation: DeferredOperationEntity<ITestData>;
  const accountId = new Types.ObjectId().toString();

  it('make an operation', async () => {
    const created = DeferredOperationEntity.make<ITestData>({
      typeId: 20,
      accountId,
      startedAt: DateVo.make(new Date()).toValue(),
      completesAt: DateVo.make(timePlugin.createFutureDate(360000)).toValue(),
      data: {
        test: 'testing',
      },
    });

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    createdValue.setType(
      DeferredOperationTypeEntity.make({
        typeId: 20,
        name: 'Test',
        event: 'testEvent',
      }).toValue()
    );

    const saved = await defOpRepo.save(createdValue);
    expect(saved.success).to.be.true;
    const savedValue = saved.toValue();
    expect(savedValue).to.be.instanceOf(DeferredOperationEntity);
    expect(savedValue.isNew).to.be.false;

    operation = createdValue;
  });

  it('fail to make an operation - already exists', async () => {
    const saved = await defOpRepo.save(operation);

    expect(saved.success).to.be.false;
    expect(saved.error).to.be.instanceOf(FailedToCreateOperationException);
  });

  it('find an operation', async () => {
    const found = await defOpRepo.findOne(operation.id.toString());

    expect(found.success).to.be.true;
    const foundValue = found.toValue();
    expect(foundValue).to.be.instanceOf(DeferredOperationEntity);
    expect(foundValue.isNew).to.be.false;
  });

  it('fail to find an operation - not exist', async () => {
    const found = await defOpRepo.findOne('123');

    expect(found.success).to.be.false;
    expect(found.error).to.be.instanceOf(OperationNotFoundException);
  });

  it('fail to find an operation - null', async () => {
    const found = await defOpRepo.findOne(null);

    expect(found.success).to.be.false;
    expect(found.error).to.be.instanceOf(OperationNotFoundException);
  });

  it('find all completed operations', async () => {
    timePlugin.setOffset(360000);
    const operations = await defOpRepo.getCompletedOperations();

    expect(operations.success).to.be.true;
    const operationValues = operations.toValue();

    for (const op of operationValues) {
      expect(op).to.be.instanceOf(DeferredOperationEntity);
    }

    timePlugin.resetOffset();
  });

  it('update operation data', async () => {
    operation.updateData({ test: 'another one' });
    const updated = await defOpRepo.updateOne(operation);

    expect(updated.success).to.be.true;
  });

  it('fail to update an operation - null', async () => {
    const updated = await defOpRepo.updateOne(null);

    expect(updated.success).to.be.false;
  });

  it('check if an account has an operation', async () => {
    const found = await defOpRepo.getByAccountAndType(accountId, 20);

    expect(found.success).to.be.true;
  });

  it('fail to check if an account has an operation - does not have type', async () => {
    const found = await defOpRepo.getByAccountAndType(accountId, 200);

    expect(found.success).to.be.false;
  });

  it('fail to check if an account has an operation - null', async () => {
    const found = await defOpRepo.getByAccountAndType(null, null);

    expect(found.success).to.be.false;
  });

  it('delete an operation', async () => {
    const deleted = await defOpRepo.deleteOne(operation.id.toString());

    expect(deleted.success).to.be.true;
  });

  it('delete all completed operations', async () => {
    const created = DeferredOperationEntity.make<ITestData>({
      typeId: 1,
      accountId: new Types.ObjectId().toString(),
      startedAt: DateVo.make(new Date()).toValue(),
      completesAt: DateVo.make(timePlugin.createFutureDate(360000)).toValue(),
      data: {
        test: 'testing',
      },
    });

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    createdValue.setType(
      DeferredOperationTypeEntity.make({
        typeId: 1,
        name: 'Test',
        event: 'testEvent',
      }).toValue()
    );

    const saved = await defOpRepo.save(createdValue);
    expect(saved.success).to.be.true;

    timePlugin.setOffset(400000);
    const deleted = await defOpRepo.deleteMany();
    expect(deleted.success).to.be.true;

    const completed = await defOpRepo.getCompletedOperations();
    expect(completed.success).to.be.false; // all deleted
  });

  it('fail to delete an operation - not exist', async () => {
    const deleted = await defOpRepo.deleteOne('62626f6ba9a5ff18b9749156');

    expect(deleted.success).to.be.false;
  });

  it('fail to delete an operation - null', async () => {
    const deleted = await defOpRepo.deleteOne(null);

    expect(deleted.success).to.be.false;
  });

  it('fail to find all operations - none at this time', async () => {
    const operations = await defOpRepo.getCompletedOperations();

    expect(operations.success).to.be.false;
  });

  it('find operation type by id', async () => {
    const found = await opTypeRepo.findOneByTypeId(1);

    expect(found.success).to.be.true;
    const foundValue = found.toValue();
    expect(foundValue).to.be.instanceOf(DeferredOperationTypeEntity);
  });

  it('fail to find operation type - not exist', async () => {
    const found = await opTypeRepo.findOneByTypeId(99999);

    expect(found.success).to.be.false;
    expect(found.error).to.be.instanceOf(OperationTypeNotFoundException);
  });

  it('fail to find operation type - null', async () => {
    const found = await opTypeRepo.findOneByTypeId(null);

    expect(found.success).to.be.false;
    expect(found.error).to.be.instanceOf(OperationTypeNotFoundException);
  });

  after(async () => {
    await DeferredOperationModel.deleteMany({});
  });
});
