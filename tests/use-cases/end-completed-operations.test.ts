import { container, containerTokens } from '@container';
import { ITimePlugin } from '@shared';
import {
  IGetCompletedOperationsUseCase,
  IEndCompletedOperationsUseCase,
  DeferredOperationDto,
  ICreateDeferredOperationUseCase,
  CreateDeferredOperationDto,
} from '@def-op';
import { ITestData } from '@types';
import { expect } from 'chai';
import { Types } from 'mongoose';
import { DeferredOperationModel } from '@infra';

describe('end completed operations use case', async () => {
  const getCompleted = container.get<IGetCompletedOperationsUseCase>(
    containerTokens.getCompletedOperationsUseCase
  );
  const endCompleted = container.get<IEndCompletedOperationsUseCase>(
    containerTokens.endCompletedOperationsUseCase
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

  it('get all completed operations', async () => {
    timePlugin.setOffset(400000);
    const found = await getCompleted.execute();

    expect(found.success).to.be.true;
    expect(found.toValue().length).to.equal(1);
  });

  it('end all completed operations', async () => {
    const ended = await endCompleted.execute();

    expect(ended.success).to.be.true;
    const operations = await getCompleted.execute();
    expect(operations.success).to.be.false; // there are none
    timePlugin.resetOffset();
  });

  it('fail to end all completed - no operations', async () => {
    const ended = await endCompleted.execute();

    expect(ended.success).to.be.false;
  });

  after(async () => {
    await DeferredOperationModel.deleteMany({});
  });
});
