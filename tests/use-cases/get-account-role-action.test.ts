import {
  IGetAccountRoleTypesUseCase,
  AccountRoleTypeDto,
  IGetAccountRoleActionUseCase,
  AccountRoleActionDto,
} from '@account';
import { container, containerTokens } from '@container';
import { expect } from 'chai';

describe('account role use case', () => {
  it('get account role types', async () => {
    const getAccountRoleType = container.get<IGetAccountRoleTypesUseCase>(
      containerTokens.getAccountRoleTypeUseCase
    );
    const types = await getAccountRoleType.execute();

    expect(types.success).to.be.true;
    const typeValues = types.toValue();

    for (const type of typeValues) {
      expect(type).to.be.instanceOf(AccountRoleTypeDto);
    }
  });

  it('get account role action', async () => {
    const getAccountRoleAction = container.get<IGetAccountRoleActionUseCase>(
      containerTokens.getAccountRoleActionUseCase
    );
    const actions = await getAccountRoleAction.execute();

    expect(actions.success).to.be.true;
    const actionValues = actions.toValue();

    for (const action of actionValues) {
      expect(action).to.be.instanceOf(AccountRoleActionDto);
    }
  });
});
