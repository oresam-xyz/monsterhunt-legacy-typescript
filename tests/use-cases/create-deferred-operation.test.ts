import { container, containerTokens } from '@container';
import { ITimePlugin } from '@shared';
import {
  ICreateDeferredOperationUseCase,
  CreateDeferredOperationDto,
  DeferredOperationDto,
} from '@def-op';
import { expect } from 'chai';
import { Types } from 'mongoose';
import { DeferredOperationModel } from '@infra';

interface ITestData {
  test: string;
}

describe('create deferred operation use case', () => {
  const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
  const createDefOp = container.get<ICreateDeferredOperationUseCase<ITestData>>(
    containerTokens.createDeferredOperationUseCase
  );

  it('create an operation', async () => {
    const created = await createDefOp.execute(
      new CreateDeferredOperationDto(
        1,
        new Types.ObjectId().toString(),
        { test: 'testing' },
        timePlugin.createFutureDate(800000)
      )
    );

    expect(created.success).to.be.true;
    expect(created.toValue()).to.be.instanceOf(DeferredOperationDto);
  });

  it('fail to create an operation - invalid type', async () => {
    const created = await createDefOp.execute(
      new CreateDeferredOperationDto(
        null,
        new Types.ObjectId().toString(),
        { test: 'testing' },
        timePlugin.createFutureDate(20000)
      )
    );

    expect(created.success).to.be.false;
  });

  it('fail to create operation - null', async () => {
    const created = await createDefOp.execute(null);

    expect(created.success).to.be.false;
  });

  it('fail to create an operation - partial dto', async () => {
    const created = await createDefOp.execute(
      new CreateDeferredOperationDto(1, null, { test: 'testing' }, null)
    );

    expect(created.success).to.be.false;
  });

  after(async () => {
    await DeferredOperationModel.deleteMany({});
  });
});
