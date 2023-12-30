import { DiscordIdVo } from '@shared';
import { ValidationException } from '@shared';
import { expect } from 'chai';

describe('discord id vo', () => {
  let id: DiscordIdVo;
  let testId = '363035228198928407';

  it('create a discord id', () => {
    const created = DiscordIdVo.make(testId);

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(DiscordIdVo);

    id = createdValue;
  });

  it('fail to make a discord id - null', () => {
    const created = DiscordIdVo.make(null);

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(ValidationException);
  });

  it('fail to make a discord id - bad string', () => {
    const created = DiscordIdVo.make('36303522819892840a');

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(ValidationException);
  });

  it('fail to make a discord id - invalid range', () => {
    const created = DiscordIdVo.make('3783839');

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(ValidationException);
  });

  it('get the string value of the id', () => {
    const stringId = id.toString();

    expect(stringId).to.equal(testId);
  });
});
