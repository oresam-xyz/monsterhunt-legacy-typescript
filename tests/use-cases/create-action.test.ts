import { ICreateActionUseCase, CreateActionDto, ActionDto } from '@action';
import { container, containerTokens } from '@container';
import { expect } from 'chai';
import { Types } from 'mongoose';

interface ITestData {
  test: string;
}

describe('create action use case', () => {
  const createAction = container.get<ICreateActionUseCase<ITestData>>(
    containerTokens.createActionUseCase
  );

  it('create an action', async () => {
    const created = await createAction.execute(
      new CreateActionDto(1, new Types.ObjectId().toString(), null, {
        test: 'testing',
      })
    );

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(ActionDto);
  });

  it('fail to create an action - no type', async () => {
    const created = await createAction.execute(
      new CreateActionDto(null, new Types.ObjectId().toString(), null, {
        test: 'testing',
      })
    );

    expect(created.success).to.be.false;
  });

  it('fail to create an action - null', async () => {
    const created = await createAction.execute(null);

    expect(created.success).to.be.false;
  });

  it('fail to create an action - no data', async () => {
    const created = await createAction.execute(
      new CreateActionDto(1, new Types.ObjectId().toString(), null, null)
    );

    expect(created.success).to.be.false;
  });
});
