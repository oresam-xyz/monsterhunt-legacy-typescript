import { container, containerTokens } from '@container';
import { ITimePlugin } from '@shared';
import {
  IGetDeferredOperationUseCase,
  DeferredOperationDto,
  ICreateDeferredOperationUseCase,
  CreateDeferredOperationDto,
  DeferredOperationEntity,
} from '@def-op';
import { ITestData } from '@types';
import { expect } from 'chai';
import { Types } from 'mongoose';
import { DeferredOperationModel } from '@infra';

describe('get deferred operation use case', () => {
  const getOperation = container.get<IGetDeferredOperationUseCase<ITestData>>(
    containerTokens.getDeferredOperationUseCase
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
        timePlugin.createFutureDate(360000)
      )
    );

    expect(created.success).to.be.true;
    operation = created.toValue();
  });

  it('get an operation', async () => {
    const found = await getOperation.execute(operation.id);

    expect(found.success).to.be.true;
    expect(found.toValue()).to.be.instanceOf(DeferredOperationEntity);
  });

  it('fail to get an operation - invalid id', async () => {
    const found = await getOperation.execute('69420');

    expect(found.success).to.be.false;
  });

  it('fail to find an operation - null', async () => {
    const found = await getOperation.execute(null);

    expect(found.success).to.be.false;
  });

  after(async () => {
    await DeferredOperationModel.deleteMany({});
  });
});
