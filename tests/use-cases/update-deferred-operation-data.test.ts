import { container, containerTokens } from '@container';
import { ITimePlugin } from '@shared';
import {
  IUpdateDeferredOperationDataUseCase,
  DeferredOperationDto,
  ICreateDeferredOperationUseCase,
  CreateDeferredOperationDto,
  UpdateDeferredOperationDataDto,
} from '@def-op';
import { ITestData } from '@types';
import { expect } from 'chai';
import { Types } from 'mongoose';
import { DeferredOperationModel } from '@infra';

describe('update deferred operation data use case', () => {
  const updateData = container.get<
    IUpdateDeferredOperationDataUseCase<ITestData>
  >(containerTokens.updateDeferredOperationDataUseCase);
  const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
  let operation: DeferredOperationDto<ITestData>;

  before(async () => {
    const createOp = container.get<ICreateDeferredOperationUseCase<ITestData>>(
      containerTokens.createDeferredOperationUseCase
    );
    const created = await createOp.execute(
      new CreateDeferredOperationDto(
        1,
        new Types.ObjectId().toString(),
        { test: '123' },
        timePlugin.createFutureDate(360000)
      )
    );

    expect(created.success).to.be.true;
    operation = created.toValue();
  });

  it('update operation data', async () => {
    const updated = await updateData.execute(
      new UpdateDeferredOperationDataDto(operation.id, { test: '456' })
    );

    expect(updated.success).to.be.true;
    const updatedValue = updated.toValue();
    expect(updatedValue.data.test).to.equal('456');
  });

  it('fail to update operation - invalid id', async () => {
    const updated = await updateData.execute(
      new UpdateDeferredOperationDataDto('69420', { test: '456' })
    );

    expect(updated.success).to.be.false;
  });

  it('fail to update operation - no data', async () => {
    const updated = await updateData.execute(
      new UpdateDeferredOperationDataDto(operation.id, null)
    );

    expect(updated.success).to.be.false;
  });

  it('fail to update operation - null', async () => {
    const updated = await updateData.execute(null);

    expect(updated.success).to.be.false;
  });

  after(async () => DeferredOperationModel.deleteMany({}));
});
