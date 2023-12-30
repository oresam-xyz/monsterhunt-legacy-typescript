import {
  AccountStateVo,
  AccountStateType,
  InvalidAccountStateException,
} from '@account';
import { cast } from '@shared';
import { expect } from 'chai';

describe('account state tests', () => {
  let state: AccountStateVo;

  it('create a default state', () => {
    const created = AccountStateVo.make();

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(AccountStateVo);
    expect(createdValue.raw).to.equal(AccountStateType.OPEN);
  });

  it('create a value from something already existing', () => {
    const created = AccountStateVo.make(AccountStateType.OPEN);

    expect(created.success).to.be.true;
    expect(created.toValue().toValue()).to.equal(AccountStateType.OPEN);
  });

  it('create a valid state with a different state type', () => {
    const created = AccountStateVo.make(AccountStateType.CLOSING);

    expect(created.success).to.be.true;
    expect(created.toValue().toValue()).to.equal('CLOSING');
  });

  it('fail to create a state - invalid state', () => {
    const created = AccountStateVo.make(cast<AccountStateType>('AWESOME'));

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(InvalidAccountStateException);
  });

  it('fail to create a state - blank string', () => {
    const created = AccountStateVo.make(cast<AccountStateType>(''));

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(InvalidAccountStateException);
  });
});
