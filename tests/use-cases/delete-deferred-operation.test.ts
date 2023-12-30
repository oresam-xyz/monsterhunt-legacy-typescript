import { container, containerTokens } from '@container';
import { ITimePlugin } from '@shared';
import {
  IDeleteDeferredOperationUseCase,
  DeferredOperationDto,
  ICreateDeferredOperationUseCase,
  CreateDeferredOperationDto,
} from '@def-op';
import { ITestData } from '@types';
import { expect } from 'chai';
import { Types } from 'mongoose';
import { DeferredOperationModel } from '@infra';

describe('delete deferred operation use case', () => {
  const delDefOp = container.get<IDeleteDeferredOperationUseCase>(
    containerTokens.deleteDeferredOperationUseCase
  );
  const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
  let operation: DeferredOperationDto<ITestData>;

  before(async () => {
    const createDefOp = container.get<
      ICreateDeferredOperationUseCase<ITestData>
    >(containerTokens.createDeferredOperationUseCase);
    const created = await createDefOp.execute(
      new CreateDeferredOperationDto(
        1,
        new Types.ObjectId().toString(),
        { test: 'testing' },
        timePlugin.createFutureDate(800000)
      )
    );

    expect(created.success).to.be.true;
    operation = created.toValue();
  });

  it('delete deferred operation', async () => {
    const deleted = await delDefOp.execute(operation.id);

    expect(deleted.success).to.be.true;
  });

  it('fail to delete the operation - invalid id', async () => {
    const deleted = await delDefOp.execute('69420');

    expect(deleted.success).to.be.false;
  });

  it('fail to delete the operation', async () => {
    const deleted = await delDefOp.execute(null);

    expect(deleted.success).to.be.false;
  });

  after(async () => {
    await DeferredOperationModel.deleteMany({});
  });
});
