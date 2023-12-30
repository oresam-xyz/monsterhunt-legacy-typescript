import { CommandKeyVo, InvalidCommandKeyException } from '@cmd';
import { ValidationException } from '@shared';
import { expect } from 'chai';

describe('command key vo', () => {
  let key: CommandKeyVo;

  it('make a command key', () => {
    const created = CommandKeyVo.make('ACCOUNT_COMMAND');

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(CommandKeyVo);

    key = createdValue;
  });

  it('fail to make a command key - null', () => {
    const created = CommandKeyVo.make(null);

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(ValidationException);
  });

  it('fail to make a command key - invalid input', () => {
    const created = CommandKeyVo.make('account');

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(InvalidCommandKeyException);
  });

  it('fail to make a command key - invalid input', () => {
    const created = CommandKeyVo.make('ACCOUNT_');

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(InvalidCommandKeyException);
  });

  it('fail to make a command key - invalid input', () => {
    const created = CommandKeyVo.make('ACCOUNT_SUB');

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(InvalidCommandKeyException);
  });
});
