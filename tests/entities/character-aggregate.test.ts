import { CharacterAggregate, CharacterNameVo } from '@character';
import { container, containerTokens } from '@container';
import { ITimePlugin, DateVo, GameVersionVo } from '@shared';
import { expect } from 'chai';
import { Types } from 'mongoose';

describe('character aggregate', () => {
  const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
  let character: CharacterAggregate;

  it('create a character', () => {
    const created = CharacterAggregate.make({
      name: CharacterNameVo.make('maichuw').toValue(),
      accountId: new Types.ObjectId().toString(),
      createdAt: DateVo.make(timePlugin.createDate()).toValue(),
      gameVersion: GameVersionVo.make().toValue(),
    });

    expect(created.success).to.be.true;
    const value = created.toValue();
    expect(value).to.be.instanceOf(CharacterAggregate);
    character = value;
  });

  it('fail to create a character - null', () => {
    const created = CharacterAggregate.make({
      name: CharacterNameVo.make('maichuw').toValue(),
      accountId: null,
      createdAt: DateVo.make(timePlugin.createDate()).toValue(),
      gameVersion: null,
    });

    expect(created.success).to.be.false;
  });

  it('fail to create a character - partial data', () => {
    const created = CharacterAggregate.make(null);

    expect(created.success).to.be.false;
  });
});
