import {
  IAccountRoleTypeRepo,
  IAccountRoleActionRepo,
  AccountRoleTypeEntity,
  AccountRoleActionEntity,
} from '@account';
import { container, containerTokens } from '@container';
import { expect } from 'chai';

describe('account role repositories', () => {
  const accountRoleTypeRepo = container.get<IAccountRoleTypeRepo>(
    containerTokens.mongoAccountRoleTypeRepo
  );
  const accountRoleActionRepo = container.get<IAccountRoleActionRepo>(
    containerTokens.mongoAccountRoleActionRepo
  );

  it('list all account role types', async () => {
    const roles = await accountRoleTypeRepo.listAll();

    expect(roles.success).to.be.true;
    const roleValues = roles.toValue();
    expect(roleValues.length).to.be.greaterThanOrEqual(1);

    for (const roleType of roleValues) {
      expect(roleType).to.be.instanceOf(AccountRoleTypeEntity);
    }
  });

  it('list all account role actions', async () => {
    const actions = await accountRoleActionRepo.listAll();

    expect(actions.success).to.be.true;
    const actionsValues = actions.toValue();
    expect(actionsValues.length).to.be.greaterThanOrEqual(1);

    for (const roleAction of actionsValues) {
      expect(roleAction).to.be.instanceOf(AccountRoleActionEntity);
    }
  });
});
