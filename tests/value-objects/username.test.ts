import { UsernameVo } from '@account';
import { ValidationException } from '@shared';
import { expect } from 'chai';

describe('username vo', () => {
  let username: UsernameVo;

  it('make a username', () => {
    const created = UsernameVo.make('iamchets');

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(UsernameVo);

    username = createdValue;
  });

  it('get string value of username', () => {
    expect(username.toString()).to.equal('iamchets');
  });

  it('fail to make a username - null', () => {
    const created = UsernameVo.make(null);

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(ValidationException);
  });

  it('fail to make a username - low range', () => {
    const created = UsernameVo.make('T');

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(ValidationException);
  });

  it('fail to make a username - high range', () => {
    const created = UsernameVo.make('superfraja-cajalistic-expialladocious');

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(ValidationException);
  });
});
