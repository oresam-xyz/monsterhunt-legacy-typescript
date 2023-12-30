import { AccountRoleVo } from '@account';
import { ValidationException } from '@shared';
import { expect } from 'chai';

describe('account role vo', () => {
  let role: AccountRoleVo;

  it('make a default role', () => {
    const created = AccountRoleVo.make();

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(AccountRoleVo);

    role = createdValue;
  });

  it('fail to make a role - invalid props', () => {
    const created = AccountRoleVo.make({
      typeId: 1,
      givenAt: null,
      givenBy: 'yourmom',
    });

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(ValidationException);
  });
});
