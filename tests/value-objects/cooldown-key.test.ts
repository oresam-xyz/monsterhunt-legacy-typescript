import { CooldownKeyVo, InvalidCooldownKeyException } from '@cooldown';
import { ValidationException } from '@shared';
import { expect } from 'chai';

describe('cooldown key vo', () => {
  let key: CooldownKeyVo;

  it('make a cooldown key', () => {
    const created = CooldownKeyVo.make('ACCOUNT_COMMAND');

    expect(created.success).to.be.true;
    expect(created.toValue()).to.be.instanceOf(CooldownKeyVo);

    key = created.toValue();
  });

  it('fail to make a cooldown key - invalid input', () => {
    const created = CooldownKeyVo.make('account');

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(InvalidCooldownKeyException);
  });

  it('fail to make a cooldown key - null', () => {
    const created = CooldownKeyVo.make(null);

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(ValidationException);
  });
});
