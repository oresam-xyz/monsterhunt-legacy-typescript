import { IGetActionTypeUseCase, ActionTypeDto } from '@action';
import { container, containerTokens } from '@container';
import { expect } from 'chai';

describe('get action type use case', () => {
  const getActionType = container.get<IGetActionTypeUseCase>(
    containerTokens.getActionTypeUseCase
  );

  it('get action type', async () => {
    const found = await getActionType.execute(1);

    expect(found.success).to.be.true;
    const foundValue = found.toValue();
    expect(foundValue).to.be.instanceOf(ActionTypeDto);
  });

  it('fail to get action type - not exist', async () => {
    const found = await getActionType.execute(69420);

    expect(found.success).to.be.false;
  });

  it('fail to get action type - null', async () => {
    const found = await getActionType.execute(null);

    expect(found.success).to.be.false;
  });
});
